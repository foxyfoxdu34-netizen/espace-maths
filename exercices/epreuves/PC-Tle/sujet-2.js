// Épreuve type de spécialité physique-chimie, sujet original (format 2027 : 3 h 30, 18 points + 2 points de langue).
import { R, svg, ligne, texte, fleche, COULEURS as C } from "../../problemes-pc.js";

// Lunette afocale : un rayon incliné par le centre de l'objectif, et un second parallèle (corrigé)
const lunette = (() => {
  const y0 = 130, x1 = 110, x2 = 470, f = 350, yB = y0 + 36, xf = f + 10;
  const lentille = (x, nom) => fleche(x, y0, x, 32, C.noir) + fleche(x, y0, x, 228, C.noir) + texte(x, 22, nom);
  // rayon passant par O1 puis B1, et rayon parallèle à lui frappant l'objectif plus haut, passant aussi par B1
  const pente = (yB - y0) / (xf - x1), yh = 80, k = (yB - yh) / (xf - x1);
  const a1 = y0 + pente * (x2 - x1), a2 = yh + k * (x2 - x1), sortie = (y0 - yB) / (x2 - xf);
  let s = ligne(20, y0, 600, y0, "#676b78", 1) + lentille(x1, "L₁ (objectif)") + lentille(x2, "L₂ (oculaire)");
  s += ligne(30, y0 - pente * 80, x2, a1, C.bleu, 2) + ligne(30, yh - pente * 80, x1, yh, C.bleu, 2) + ligne(x1, yh, x2, a2, C.bleu, 2);
  for (const y of [a1, a2]) s += ligne(x2, y, 590, y + sortie * (590 - x2), C.bleu, 2);
  s += ligne(xf, yB, x2, y0, C.vert, 1.4, 'stroke-dasharray="6 4"') + fleche(xf, y0, xf, yB, C.rouge);
  s += texte(xf - 6, yB + 18, "B₁", C.rouge, "end") + texte(xf, y0 - 8, "F′₁ = F₂") + texte(x1 - 14, y0 + 16, "O₁") + texte(x2 + 14, y0 - 8, "O₂");
  return svg(620, 250, s, "Lunette afocale : deux rayons parallèles venus de l'infini se croisent en B1 dans le plan focal commun, puis ressortent parallèles entre eux et plus inclinés");
})();

export default {
  titre: "Sujet type 2 : observer la Terre, imiter la banane, dater l'eau",
  duree: 210,
  calculatrice: "L'usage de la calculatrice avec mode examen actif est autorisé.",
  langue: 2,
  consignes: "Le sujet comporte trois exercices indépendants. Toute démarche, même incomplète, est valorisée si elle est clairement expliquée.",
  exercices: [
    {
      titre: "Un petit satellite d'observation", points: 8,
      notions: ["Mouvement dans un champ de gravitation", "Lunette astronomique", "Diffraction", "Effet photoélectrique et photons", "Effet Doppler"],
      enonce: R`Un petit satellite photographie les cultures et les forêts depuis une orbite circulaire, à l'altitude $h = 500\ \mathrm{km}$. On étudie son mouvement, son instrument d'optique, son capteur et la réception de ses signaux.

**Données :**

- produit de la constante de gravitation par la masse de la Terre : $G\,M_T = 3{,}986 \times 10^{14}\ \mathrm{m^3\cdot s^{-2}}$ ; rayon de la Terre : $R_T = 6{,}371 \times 10^{6}\ \mathrm{m}$ ;
- vitesse de la lumière : $c = 3{,}00 \times 10^{8}\ \mathrm{m\cdot s^{-1}}$ ; constante de Planck : $h_P = 6{,}63 \times 10^{-34}\ \mathrm{J\cdot s}$ ; $1\ \mathrm{eV} = 1{,}60 \times 10^{-19}\ \mathrm{J}$ ;
- pour les petits angles exprimés en radians : $\tan\theta \approx \theta$.

### 1. Le mouvement du satellite

Le mouvement est étudié dans le référentiel géocentrique supposé galiléen. Le satellite, de masse $m$, n'est soumis qu'à l'attraction de la Terre.

**Q1.** Donner l'expression vectorielle de la force exercée par la Terre sur le satellite, en utilisant le repère de Frenet $(S\,;\,\vec{u}_t,\,\vec{u}_n)$ et la distance $r = R_T + h$.

**Q2.** Montrer que le mouvement est uniforme et que la vitesse s'exprime par $v = \sqrt{\dfrac{G\,M_T}{r}}$.

**Q3.** Calculer la valeur de cette vitesse, puis celle de la période de révolution. Combien de tours complets le satellite fait-il en 24 heures ?

**Q4.** Un autre satellite d'observation, sur une orbite circulaire de rayon $7{,}157 \times 10^{6}\ \mathrm{m}$, a une période de $6{,}03 \times 10^{3}\ \mathrm{s}$. Vérifier que les deux satellites obéissent à la troisième loi de Kepler.

### 2. L'instrument d'optique

L'instrument est modélisé par une lunette afocale : un objectif $L_1$ de distance focale $f_1' = 1{,}50\ \mathrm{m}$ et un oculaire $L_2$ de distance focale $f_2' = 30\ \mathrm{mm}$.

**Q5.** Schématiser la lunette sans souci d'échelle. Construire l'image intermédiaire et l'image finale d'un objet très éloigné dont un point est situé hors de l'axe optique.

**Q6.** Établir l'expression du grossissement $G = \dfrac{\theta'}{\theta}$ en fonction de $f_1'$ et $f_2'$, puis le calculer.

On veut distinguer au sol deux points distants de $2{,}0\ \mathrm{m}$, situés à la verticale du satellite. La diffraction par l'ouverture circulaire de l'objectif, de diamètre $D$, limite la netteté : deux points ne sont séparés que si leur écart angulaire est supérieur à $\theta_0 = \dfrac{\lambda}{D}$ environ.

**Q7.** Déterminer le diamètre minimal de l'objectif pour $\lambda = 550\ \mathrm{nm}$. Pourquoi les satellites qui observent en infrarouge ($\lambda = 10\ \mathrm{\mu m}$) donnent-ils des images moins détaillées à diamètre égal ?

### 3. Le capteur de lumière

Un détecteur de référence utilise l'effet photoélectrique. Le travail d'extraction du métal est $W = 2{,}10\ \mathrm{eV}$.

**Q8.** Calculer, en électronvolts, l'énergie d'un photon de longueur d'onde $550\ \mathrm{nm}$.

**Q9.** Montrer que cette lumière extrait des électrons et déterminer leur énergie cinétique maximale.

**Q10.** Déterminer la longueur d'onde maximale détectable. Conclure pour l'infrarouge.

### 4. La réception du signal

Le satellite émet un signal radio de fréquence $f_E = 2{,}200\ \mathrm{GHz}$. Quand la vitesse du satellite est dirigée vers la station au sol, la fréquence reçue $f_R$ vérifie $f_R - f_E \approx f_E\,\dfrac{v}{c}$.

**Q11.** Calculer le décalage maximal de fréquence. Décrire l'évolution de la fréquence reçue pendant le passage du satellite au-dessus de la station, et indiquer ce que le récepteur doit être capable de faire.`,
      corrige: R`**Q1.** (0,5 point) $\vec F = \dfrac{G\,M_T\,m}{r^2}\,\vec{u}_n$, où $\vec{u}_n$ est dirigé vers le centre de la Terre.

**Q2.** (1 point) Deuxième loi de Newton : $m\vec a = \vec F$, donc $\vec a = \dfrac{GM_T}{r^2}\,\vec{u}_n$. Dans le repère de Frenet, $\vec a = \dfrac{\mathrm{d}v}{\mathrm{d}t}\,\vec{u}_t + \dfrac{v^2}{r}\,\vec{u}_n$. On identifie : $\dfrac{\mathrm{d}v}{\mathrm{d}t} = 0$, le mouvement est **uniforme**, et $\dfrac{v^2}{r} = \dfrac{GM_T}{r^2}$, d'où $v = \sqrt{\dfrac{GM_T}{r}}$.

**Q3.** (1 point) $r = 6{,}371 \times 10^{6} + 5{,}00 \times 10^{5} = 6{,}871 \times 10^{6}\ \mathrm{m}$. $v = \sqrt{\dfrac{3{,}986 \times 10^{14}}{6{,}871 \times 10^{6}}} = 7{,}62 \times 10^{3}\ \mathrm{m\cdot s^{-1}}$. $T = \dfrac{2\pi r}{v} = 5{,}67 \times 10^{3}\ \mathrm{s}$ (environ 94 min). $\dfrac{86\,400}{5\,668} = 15{,}2$ : 15 tours complets.

**Q4.** (0,75 point) Premier satellite : $\dfrac{T^2}{r^3} = \dfrac{(5{,}67 \times 10^{3})^2}{(6{,}871 \times 10^{6})^3} = 9{,}9 \times 10^{-14}\ \mathrm{s^2\cdot m^{-3}}$. Second : $\dfrac{(6{,}03 \times 10^{3})^2}{(7{,}157 \times 10^{6})^3} = 9{,}9 \times 10^{-14}\ \mathrm{s^2\cdot m^{-3}}$. Le rapport est le même : la loi est vérifiée.

**Q5.** (0,75 point) L'image intermédiaire se forme dans le plan focal image de $L_1$, confondu avec le plan focal objet de $L_2$. Les rayons issus de $B_1$ sortent de $L_2$ parallèles entre eux et au segment $B_1O_2$ (en pointillés) : l'image finale est à l'infini.

${lunette}

**Q6.** (0,5 point) $\theta \approx \tan\theta = \dfrac{A_1B_1}{f_1'}$ et $\theta' \approx \dfrac{A_1B_1}{f_2'}$, donc $G = \dfrac{f_1'}{f_2'} = \dfrac{1{,}50}{0{,}030} = 50$.

**Q7.** (1 point) Écart angulaire des deux points : $\theta = \dfrac{2{,}0}{5{,}00 \times 10^{5}} = 4{,}0 \times 10^{-6}\ \mathrm{rad}$. Il faut $\dfrac{\lambda}{D} \leq \theta$, donc $D \geq \dfrac{550 \times 10^{-9}}{4{,}0 \times 10^{-6}} = 0{,}14\ \mathrm{m}$. À $10\ \mathrm{\mu m}$, la longueur d'onde est 18 fois plus grande : à diamètre égal, l'angle limite est 18 fois plus grand et les détails visibles 18 fois plus grossiers.

**Q8.** (0,5 point) $E = \dfrac{h_P c}{\lambda} = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^{8}}{550 \times 10^{-9}} = 3{,}62 \times 10^{-19}\ \mathrm{J} = 2{,}26\ \mathrm{eV}$.

**Q9.** (0,75 point) $2{,}26\ \mathrm{eV} > 2{,}10\ \mathrm{eV}$ : l'énergie du photon suffit à extraire un électron. Conservation de l'énergie : $E = W + E_{c,\max}$, donc $E_{c,\max} = 0{,}16\ \mathrm{eV} = 2{,}6 \times 10^{-20}\ \mathrm{J}$.

**Q10.** (0,5 point) À la limite, $\dfrac{h_P c}{\lambda} = W$ : $\lambda_{\max} = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^{8}}{2{,}10 \times 1{,}60 \times 10^{-19}} = 5{,}92 \times 10^{-7}\ \mathrm{m} = 592\ \mathrm{nm}$. L'infrarouge, de longueur d'onde supérieure à $800\ \mathrm{nm}$, n'est pas détecté, quelle que soit son intensité.

**Q11.** (0,75 point) $\Delta f = 2{,}200 \times 10^{9} \times \dfrac{7{,}62 \times 10^{3}}{3{,}00 \times 10^{8}} = 5{,}6 \times 10^{4}\ \mathrm{Hz}$, soit $56\ \mathrm{kHz}$. La fréquence reçue est plus élevée que $f_E$ quand le satellite approche, égale à $f_E$ quand il passe au plus près, puis plus faible quand il s'éloigne. Le récepteur doit donc ajuster en continu sa fréquence d'écoute.`,
    },
    {
      titre: "L'arôme de banane", points: 5.5,
      notions: ["Synthèse organique", "Sens d’évolution spontanée et piles", "Analyse d’un système par des méthodes physiques"],
      enonce: R`L'éthanoate de 3-méthylbutyle donne aux confiseries leur goût de banane. On le synthétise au laboratoire à partir de l'acide éthanoïque et du 3-méthylbutan-1-ol, en présence d'acide sulfurique :

$$\mathrm{CH_3COOH + C_5H_{11}OH \rightleftarrows CH_3COOC_5H_{11} + H_2O}$$

**Protocole.** On chauffe à reflux pendant 45 minutes $15{,}0\ \mathrm{mL}$ d'acide éthanoïque, $10{,}0\ \mathrm{mL}$ de 3-méthylbutan-1-ol et quelques gouttes d'acide sulfurique concentré. Après refroidissement, on lave la phase organique avec une solution d'hydrogénocarbonate de sodium, on la sèche, puis on la distille. On recueille $9{,}3\ \mathrm{g}$ d'ester.

**Données :**

| Espèce | Masse molaire ($\mathrm{g\cdot mol^{-1}}$) | Masse volumique ($\mathrm{g\cdot mL^{-1}}$) |
|---|---|---|
| acide éthanoïque | $60{,}0$ | $1{,}05$ |
| 3-méthylbutan-1-ol | $88{,}0$ | $0{,}81$ |
| éthanoate de 3-méthylbutyle | $130{,}0$ | $0{,}87$ |

Bandes d'absorption infrarouge : $\mathrm{O{-}H}$ d'un alcool : $3\,200$ à $3\,400\ \mathrm{cm^{-1}}$, forte et large ; $\mathrm{O{-}H}$ d'un acide carboxylique : $2\,500$ à $3\,200\ \mathrm{cm^{-1}}$, très large ; $\mathrm{C{=}O}$ : $1\,700$ à $1\,760\ \mathrm{cm^{-1}}$, forte.

**Q1.** Représenter la formule topologique du 3-méthylbutan-1-ol et celle de l'ester. Entourer et nommer le groupe caractéristique de l'ester.

**Q2.** Montrer que le 3-méthylbutan-1-ol est le réactif limitant.

**Q3.** À l'équilibre, l'avancement est $x_f = 8{,}25 \times 10^{-2}\ \mathrm{mol}$. Calculer le taux d'avancement final, puis la constante d'équilibre, sachant que $Q_r = \dfrac{n(\text{ester}) \times n(\text{eau})}{n(\text{acide}) \times n(\text{alcool})}$.

**Q4.** Expliquer le rôle de l'excès d'acide éthanoïque, puis celui de l'acide sulfurique. L'un des deux modifie-t-il la constante d'équilibre ?

**Q5.** Calculer le rendement de la synthèse. Le comparer au taux d'avancement final et proposer une explication à l'écart.

**Q6.** Comment le spectre infrarouge du produit permet-il de vérifier qu'il ne contient plus ni alcool ni acide ?

**Q7.** Proposer une modification du protocole qui rendrait cette synthèse plus respectueuse de l'environnement.`,
      corrige: R`**Q1.** (1 point) 3-méthylbutan-1-ol : chaîne en zigzag de quatre carbones, avec $\mathrm{OH}$ sur le premier et une ramification (un trait) sur le troisième. Ester : à gauche, un carbone relié par double liaison à $\mathrm{O}$ et portant $\mathrm{CH_3}$ (un trait), puis $\mathrm{O}$, puis la même chaîne ramifiée. Groupe caractéristique : $\mathrm{{-}CO{-}O{-}}$, groupe **ester**.

**Q2.** (0,75 point) $n(\text{acide}) = \dfrac{1{,}05 \times 15{,}0}{60{,}0} = 0{,}263\ \mathrm{mol}$ ; $n(\text{alcool}) = \dfrac{0{,}81 \times 10{,}0}{88{,}0} = 0{,}0920\ \mathrm{mol}$. Les nombres stœchiométriques sont égaux à 1 et $0{,}0920 < 0{,}263$ : l'alcool est limitant.

**Q3.** (1 point) $\tau = \dfrac{8{,}25 \times 10^{-2}}{9{,}20 \times 10^{-2}} = 0{,}90$, soit $90\ \%$. $K = \dfrac{(8{,}25 \times 10^{-2})^2}{(0{,}2625 - 0{,}0825)(0{,}0920 - 0{,}0825)} = \dfrac{6{,}81 \times 10^{-3}}{0{,}180 \times 9{,}5 \times 10^{-3}} \approx 4{,}0$.

**Q4.** (0,75 point) L'excès d'un réactif abaisse le quotient de réaction initial et déplace l'état final dans le sens direct : le taux d'avancement augmente. L'acide sulfurique est un **catalyseur** : il accélère la réaction, sans changer l'état final. Aucun des deux ne modifie $K$, qui ne dépend que de la température.

**Q5.** (1 point) $n(\text{ester}) = \dfrac{9{,}3}{130{,}0} = 7{,}15 \times 10^{-2}\ \mathrm{mol}$. Rendement : $\dfrac{7{,}15 \times 10^{-2}}{9{,}20 \times 10^{-2}} = 78\ \%$, inférieur aux $90\ \%$ attendus. L'équilibre n'était peut-être pas atteint au bout de 45 min, et une partie de l'ester est perdue lors des lavages, du séchage et de la distillation.

**Q6.** (0,5 point) Le spectre doit présenter la bande forte $\mathrm{C{=}O}$ vers $1\,740\ \mathrm{cm^{-1}}$ et ne présenter **aucune** bande large $\mathrm{O{-}H}$, ni entre $3\,200$ et $3\,400\ \mathrm{cm^{-1}}$ (alcool), ni entre $2\,500$ et $3\,200\ \mathrm{cm^{-1}}$ (acide).

**Q7.** (0,5 point) Une proposition justifiée parmi : remplacer l'acide sulfurique par un catalyseur solide, récupéré par filtration et réutilisable ; récupérer l'acide éthanoïque en excès ; éliminer l'eau formée pour éviter le grand excès ; utiliser un alcool issu de la fermentation de végétaux ; chauffer aux micro-ondes, plus rapidement.`,
    },
    {
      titre: "L'âge d'une eau souterraine", points: 4.5,
      notions: ["Décroissance radioactive"],
      enonce: R`Le tritium $^{3}_{1}\mathrm{H}$ est un isotope radioactif de l'hydrogène, présent en très faible quantité dans l'eau de pluie. Quand la pluie s'infiltre dans le sol, l'eau n'est plus en contact avec l'atmosphère et son activité en tritium diminue. Une commune veut connaître l'âge de l'eau de son forage.

**Données :**

- demi-vie du tritium : $t_{1/2} = 12{,}3\ \text{ans}$ ; $1\ \text{an} = 3{,}156 \times 10^{7}\ \mathrm{s}$ ;
- activité de l'eau de pluie : $A_0 = 1{,}20\ \mathrm{Bq}$ par litre, supposée constante au cours des années ;
- activité de l'eau du forage : $A = 0{,}35\ \mathrm{Bq}$ par litre ;
- le tritium est émetteur $\beta^-$ ; numéros atomiques : $\mathrm{H}$ 1, $\mathrm{He}$ 2, $\mathrm{Li}$ 3.

**Q1.** Écrire l'équation de désintégration du tritium en citant les lois utilisées. Donner la composition du noyau formé.

**Q2.** La population de noyaux radioactifs vérifie $\dfrac{\mathrm{d}N}{\mathrm{d}t} = -\lambda\,N(t)$. Donner l'expression de $N(t)$ et montrer que $\lambda = \dfrac{\ln 2}{t_{1/2}}$.

**Q3.** Déterminer l'âge de l'eau du forage.

**Q4.** Calculer le nombre de noyaux de tritium présents dans un litre d'eau du forage.

**Q5.** La zone où la pluie s'infiltre est située à $2{,}0\ \mathrm{km}$ du forage. Estimer la vitesse moyenne de l'eau dans le sol, en mètres par an. En déduire une conséquence pour la protection du captage.

**Q6.** Dans les années 1960, des essais nucléaires ont fortement augmenté l'activité de la pluie. Quelle hypothèse du calcul est alors remise en cause ? Pourquoi, par ailleurs, cette méthode ne convient-elle pas à une eau vieille de $10\,000$ ans ?`,
      corrige: R`**Q1.** (0,75 point) Conservation du nombre de charge et du nombre de nucléons : $^{3}_{1}\mathrm{H} \rightarrow {}^{3}_{2}\mathrm{He} + {}^{\ 0}_{-1}\mathrm{e}$ (accompagné d'un antineutrino). Le noyau d'hélium 3 contient 2 protons et 1 neutron.

**Q2.** (1 point) $N(t) = N_0\,e^{-\lambda t}$. À $t = t_{1/2}$, $N = \dfrac{N_0}{2}$, donc $e^{-\lambda t_{1/2}} = \dfrac{1}{2}$, soit $\lambda\,t_{1/2} = \ln 2$.

**Q3.** (1 point) L'activité est proportionnelle à $N$ : $A = A_0\,e^{-\lambda t}$. $t = \dfrac{t_{1/2}}{\ln 2}\,\ln\dfrac{A_0}{A} = \dfrac{12{,}3}{\ln 2} \times \ln\dfrac{1{,}20}{0{,}35} = 21{,}9\ \text{ans}$, environ **22 ans**.

**Q4.** (0,75 point) $A = \lambda N$ avec $\lambda = \dfrac{\ln 2}{12{,}3 \times 3{,}156 \times 10^{7}} = 1{,}79 \times 10^{-9}\ \mathrm{s^{-1}}$. $N = \dfrac{0{,}35}{1{,}79 \times 10^{-9}} = 2{,}0 \times 10^{8}$ noyaux.

**Q5.** (0,5 point) $v = \dfrac{2\,000}{22} \approx 91\ \mathrm{m}$ par an. Une pollution met une vingtaine d'années à atteindre le forage : elle n'est détectée que très tard, et l'eau reste polluée longtemps. Il faut donc protéger toute la zone d'infiltration.

**Q6.** (0,5 point) On a supposé que $A_0$ était constante : ce n'est pas vrai pour une eau tombée dans les années 1960, dont l'activité initiale était bien plus grande. Pour $10\,000$ ans, soit plus de 800 demi-vies, il ne reste plus aucun tritium mesurable : on utilise un noyau de demi-vie plus longue, comme le carbone 14.`,
    },
  ],
};
