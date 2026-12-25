// Épreuve type de spécialité physique-chimie, sujet original (format 2027 : 3 h 30, 18 points + 2 points de langue).
import { R, graphe } from "../../problemes-pc.js";

// pH de 10,0 mL d'acide lactique (0,109 mol/L, pKA = 3,86) selon le volume de soude à 0,100 mol/L
function pH(v) {
  const V = 10 + v, ca = 1.09 / V, na = (0.1 * v) / V, Ka = 10 ** -3.86;
  let a = 0, b = 14;
  for (let i = 0; i < 60; i++) { const p = (a + b) / 2, h = 10 ** -p; (h + na - 1e-14 / h - (ca * Ka) / (Ka + h) > 0) ? (a = p) : (b = p); }
  return (a + b) / 2;
}
const titrage = graphe({ x: [0, 20, 2], y: [0, 14, 2], noms: ["volume de soude versé (mL)", "pH"], alt: "Courbe de titrage : pH du mélange selon le volume de soude versé, de 0 à 20 millilitres", courbes: [{ f: pH }], h: 340 });
const pression = graphe({ x: [0, 200, 20], y: [0, 140, 20], noms: ["temps (s)", "surpression (hPa)"], alt: "Surpression dans le flacon selon le temps, à 20 et à 45 degrés Celsius ; les deux courbes tendent vers 124 hectopascals", courbes: [{ f: (t) => 124 * (1 - 2 ** (-t / 40)), nom: "20 °C", en: [62, 72] }, { f: (t) => 124 * (1 - 2 ** (-t / 14)), nom: "45 °C", en: [24, 112] }] });
const gourde = graphe({ x: [0, 40, 4], y: [0, 100, 10], noms: ["temps (h)", "température (°C)"], alt: "Température du thé dans la gourde selon le temps, de 0 à 40 heures ; elle part de 85 degrés Celsius et tend vers 20", courbes: [{ f: (t) => 20 + 65 * Math.exp(-t / 12) }], reperes: [[0, 20, 40, 20]] });

export default {
  titre: "Sujet type 1 : détartrer, secourir, garder au chaud",
  duree: 210,
  calculatrice: "L'usage de la calculatrice avec mode examen actif est autorisé.",
  langue: 2,
  consignes: "Le sujet comporte trois exercices indépendants. Toute démarche, même incomplète, est valorisée si elle est clairement expliquée.",
  exercices: [
    {
      titre: "Un détartrant d'origine végétale", points: 8,
      notions: ["Transformations acide-base", "Force des acides et des bases", "Titrages", "Cinétique chimique", "Modèle du gaz parfait"],
      enonce: R`Le tartre qui se dépose dans les cafetières est du carbonate de calcium. Certains détartrants utilisent l'acide lactique, produit par fermentation de sucres. On étudie cet acide, puis on contrôle un détartrant du commerce et son efficacité.

**Données :**

- acide lactique : $\mathrm{CH_3{-}CH(OH){-}COOH}$, noté $\mathrm{AH}$ ; masse molaire $M = 90{,}0\ \mathrm{g\cdot mol^{-1}}$ ; valeur de référence $\mathrm{p}K_A(\mathrm{AH/A^-}) = 3{,}86$ à $25\ ^{\circ}\mathrm{C}$ ;
- masse molaire du carbonate de calcium : $100{,}1\ \mathrm{g\cdot mol^{-1}}$ ; constante des gaz parfaits : $R = 8{,}314\ \mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ ;
- masse volumique de l'eau : $1{,}00\ \mathrm{g\cdot mL^{-1}}$ ;
- pour comparer une valeur mesurée $x$, d'incertitude-type $u(x)$, à une valeur de référence, on calcule $z = \dfrac{|x - x_{\text{réf}}|}{u(x)}$ ; le résultat est jugé compatible si $z \leq 2$ ;
- zones de virage : hélianthine $3{,}1$ à $4{,}4$ ; bleu de bromothymol $6{,}0$ à $7{,}6$ ; rouge de crésol $7{,}2$ à $8{,}8$.

### 1. La molécule d'acide lactique

**Q1.** Représenter la formule topologique de l'acide lactique. Entourer les deux groupes caractéristiques et nommer les familles fonctionnelles correspondantes.

**Q2.** Donner la formule semi-développée de la base conjuguée, l'ion lactate, puis représenter le diagramme de prédominance du couple.

### 2. La force de l'acide lactique

On prépare une solution d'acide lactique de concentration $c = 1{,}00 \times 10^{-1}\ \mathrm{mol\cdot L^{-1}}$. Son pH vaut $2{,}45$.

**Q3.** Écrire l'équation de la réaction de l'acide lactique avec l'eau.

**Q4.** Calculer le taux d'avancement final de cette réaction. Conclure sur la force de l'acide lactique.

**Q5.** Déterminer la valeur du $\mathrm{p}K_A$ obtenue par cette mesure. L'incertitude-type est $u(\mathrm{p}K_A) = 0{,}05$ : le résultat est-il compatible avec la valeur de référence ?

### 3. Contrôle d'un détartrant commercial

L'étiquette d'un détartrant indique : « acide lactique $45\ \%$ en masse, densité $1{,}11$ ».

**Q6.** Montrer que la concentration attendue du détartrant en acide lactique est proche de $5{,}6\ \mathrm{mol\cdot L^{-1}}$. Expliquer pourquoi il faut le diluer avant un titrage par de la soude à $0{,}100\ \mathrm{mol\cdot L^{-1}}$.

On dilue 50 fois le détartrant. On titre $V_A = 10{,}0\ \mathrm{mL}$ de la solution obtenue par une solution d'hydroxyde de sodium de concentration $c_B = 1{,}00 \times 10^{-1}\ \mathrm{mol\cdot L^{-1}}$. Le suivi pH-métrique donne la courbe suivante.

${titrage}

**Q7.** Écrire l'équation de la réaction support du titrage. Déterminer le volume à l'équivalence, puis la concentration en acide lactique de la solution diluée.

**Q8.** En déduire le pourcentage en masse d'acide lactique du détartrant. L'incertitude-type sur ce pourcentage est de $0{,}7\ \%$ (en points de pourcentage). L'étiquette est-elle correcte ?

**Q9.** Choisir, en justifiant, un indicateur coloré adapté à ce titrage.

### 4. Efficacité du détartrage

L'acide réagit avec le tartre selon : $\mathrm{CaCO_3(s) + 2\,AH(aq) \rightarrow Ca^{2+}(aq) + 2\,A^-(aq) + CO_2(g) + H_2O(l)}$. On place un morceau de tartre dans un flacon fermé contenant un excès de détartrant. Le gaz occupe un volume constant de $1{,}00\ \mathrm{L}$. On mesure la surpression due au dioxyde de carbone à deux températures. Pour l'exploitation, on ramène les mesures de pression à $T = 298\ \mathrm{K}$.

${pression}

**Q10.** Calculer la masse de tartre dissoute à la fin de la transformation.

**Q11.** Déterminer graphiquement le temps de demi-réaction à chaque température. Nommer le facteur cinétique mis en évidence et l'interpréter à l'échelle microscopique. En déduire un conseil pour l'utilisateur.`,
      corrige: R`**Q1.** (0,75 point) Formule topologique : une chaîne de trois carbones ; le premier sommet est le groupe $\mathrm{CH_3}$, le deuxième porte $\mathrm{OH}$, le troisième porte une double liaison avec $\mathrm{O}$ et une liaison avec $\mathrm{OH}$. Groupe hydroxyle $\mathrm{{-}OH}$ : famille des **alcools**. Groupe carboxyle $\mathrm{{-}COOH}$ : famille des **acides carboxyliques**.

**Q2.** (0,5 point) Ion lactate : $\mathrm{CH_3{-}CH(OH){-}COO^-}$. L'acide $\mathrm{AH}$ prédomine pour $\mathrm{pH} < 3{,}86$ et l'ion lactate $\mathrm{A^-}$ pour $\mathrm{pH} > 3{,}86$.

**Q3.** (0,5 point) $\mathrm{AH(aq) + H_2O(l) \rightleftarrows A^-(aq) + H_3O^+(aq)}$.

**Q4.** (0,75 point) $[\mathrm{H_3O^+}]_f = 10^{-2{,}45} = 3{,}55 \times 10^{-3}\ \mathrm{mol\cdot L^{-1}}$. Si la réaction était totale, on aurait $1{,}00 \times 10^{-1}\ \mathrm{mol\cdot L^{-1}}$. $\tau = \dfrac{3{,}55 \times 10^{-3}}{1{,}00 \times 10^{-1}} = 3{,}5\ \%$. La transformation est très limitée : l'acide lactique est un **acide faible**.

**Q5.** (0,75 point) $K_A = \dfrac{[\mathrm{A^-}][\mathrm{H_3O^+}]}{[\mathrm{AH}]} = \dfrac{(3{,}55 \times 10^{-3})^2}{1{,}00 \times 10^{-1} - 3{,}55 \times 10^{-3}} = 1{,}31 \times 10^{-4}$ (concentrations rapportées à $c^{\circ} = 1\ \mathrm{mol\cdot L^{-1}}$), donc $\mathrm{p}K_A = 3{,}88$. $z = \dfrac{|3{,}88 - 3{,}86|}{0{,}05} = 0{,}4 \leq 2$ : le résultat est compatible avec la référence.

**Q6.** (0,75 point) Un litre de détartrant a une masse de $1\,110\ \mathrm{g}$ et contient $0{,}45 \times 1\,110 = 500\ \mathrm{g}$ d'acide lactique, soit $\dfrac{500}{90{,}0} = 5{,}55\ \mathrm{mol}$ : $c_0 \approx 5{,}6\ \mathrm{mol\cdot L^{-1}}$. Sans dilution, titrer $10{,}0\ \mathrm{mL}$ demanderait plus de $550\ \mathrm{mL}$ de soude, bien plus qu'une burette de $25\ \mathrm{mL}$.

**Q7.** (1 point) $\mathrm{AH(aq) + HO^-(aq) \rightarrow A^-(aq) + H_2O(l)}$. Par la méthode des tangentes parallèles, ou au maximum de la dérivée, $V_E = 10{,}9\ \mathrm{mL}$ (on accepte de $10{,}7$ à $11{,}1$). À l'équivalence, $c\,V_A = c_B V_E$ : $c = \dfrac{1{,}00 \times 10^{-1} \times 10{,}9}{10{,}0} = 1{,}09 \times 10^{-1}\ \mathrm{mol\cdot L^{-1}}$.

**Q8.** (1 point) Détartrant : $c_0 = 50 \times 0{,}109 = 5{,}45\ \mathrm{mol\cdot L^{-1}}$, soit $5{,}45 \times 90{,}0 = 491\ \mathrm{g}$ d'acide par litre. Pourcentage : $\dfrac{491}{1\,110} = 44{,}2\ \%$. $z = \dfrac{|44{,}2 - 45|}{0{,}7} = 1{,}1 \leq 2$ : l'étiquette est compatible avec la mesure.

**Q9.** (0,5 point) La zone de virage doit contenir le pH à l'équivalence, voisin de $8$ sur la courbe : le **rouge de crésol** convient. L'hélianthine virerait beaucoup trop tôt.

**Q10.** (0,75 point) La surpression finale est de $124\ \mathrm{hPa} = 1{,}24 \times 10^{4}\ \mathrm{Pa}$. $n(\mathrm{CO_2}) = \dfrac{\Delta P\,V}{RT} = \dfrac{1{,}24 \times 10^{4} \times 1{,}00 \times 10^{-3}}{8{,}314 \times 298} = 5{,}01 \times 10^{-3}\ \mathrm{mol}$. Une mole de tartre donne une mole de gaz : $m = 5{,}01 \times 10^{-3} \times 100{,}1 = 0{,}50\ \mathrm{g}$.

**Q11.** (0,75 point) La moitié de la surpression finale est $62\ \mathrm{hPa}$ : $t_{1/2} \approx 40\ \mathrm{s}$ à $20\ ^{\circ}\mathrm{C}$ et environ $14\ \mathrm{s}$ à $45\ ^{\circ}\mathrm{C}$. La **température** est un facteur cinétique : quand elle augmente, les entités sont plus agitées, les chocs sont plus fréquents et plus souvent efficaces. Conseil : utiliser le détartrant avec de l'eau tiède ou chaude.`,
    },
    {
      titre: "Livrer un colis de secours par drone", points: 5.5,
      notions: ["Deuxième loi de Newton", "Mouvement dans un champ uniforme", "Décrire un mouvement"],
      enonce: R`Après une inondation, un drone apporte des médicaments à un village isolé. Il vole horizontalement à la vitesse constante $v_0 = 12{,}0\ \mathrm{m\cdot s^{-1}}$, à la hauteur $h = 45\ \mathrm{m}$ au-dessus du sol. Le colis, de masse $m = 2{,}0\ \mathrm{kg}$, est lâché à l'instant $t = 0$.

Le mouvement est étudié dans le référentiel terrestre supposé galiléen. L'origine $O$ du repère est au sol, à la verticale du point de largage. L'axe $(Ox)$ est horizontal, dans le sens du mouvement ; l'axe $(Oz)$ est vertical, vers le haut.

**Données :** $g = 9{,}81\ \mathrm{m\cdot s^{-2}}$ ; le contenu résiste à un choc si la vitesse à l'arrivée au sol est inférieure à $6\ \mathrm{m\cdot s^{-1}}$.

### 1. Largage sans parachute

On néglige l'action de l'air.

**Q1.** Établir les coordonnées du vecteur accélération du centre de masse du colis.

**Q2.** Montrer que les équations horaires du mouvement sont $x(t) = v_0\,t$ et $z(t) = -\dfrac{1}{2}g\,t^2 + h$.

**Q3.** En déduire l'équation de la trajectoire et préciser sa nature.

**Q4.** À quelle distance horizontale de la cible le drone doit-il lâcher le colis ?

**Q5.** Par une méthode énergétique, calculer la valeur de la vitesse du colis à l'arrivée au sol. Conclure.

### 2. Largage avec parachute

Le colis est maintenant équipé d'un parachute. On étudie d'abord une chute verticale, sans vent. L'air exerce une force de frottement opposée au mouvement, de valeur $f = k\,v$ avec $k = 4{,}0\ \mathrm{N\cdot s\cdot m^{-1}}$. La poussée d'Archimède est négligée. L'axe est alors orienté vers le bas.

**Q6.** Établir l'équation différentielle vérifiée par la vitesse $v(t)$ du colis.

**Q7.** Déterminer l'expression, puis la valeur, de la vitesse limite. Le colis résiste-t-il ?

**Q8.** *Question ouverte.* Dans la réalité, le parachute s'ouvre $1{,}0\ \mathrm{s}$ après le largage. On admet que le colis prend alors presque aussitôt sa vitesse limite verticale, et qu'il est entraîné horizontalement par le vent, qui souffle à $3{,}0\ \mathrm{m\cdot s^{-1}}$ dans le sens du vol. À quelle distance horizontale de la cible faut-il lâcher le colis ?`,
      corrige: R`**Q1.** (0,5 point) Système : le colis, soumis à son seul poids. Deuxième loi de Newton : $m\vec a = m\vec g$, donc $\vec a = \vec g$ : $a_x = 0$ et $a_z = -g$.

**Q2.** (1 point) En prenant une primitive avec $\vec v(0)$ horizontal (le colis a la vitesse du drone au moment du largage) : $v_x = v_0$ et $v_z = -g\,t$. Une seconde fois, avec $x(0) = 0$ et $z(0) = h$ : $x(t) = v_0\,t$ et $z(t) = -\dfrac{1}{2}g\,t^2 + h$.

**Q3.** (0,5 point) $t = \dfrac{x}{v_0}$, donc $z(x) = -\dfrac{g}{2v_0^2}\,x^2 + h$ : la trajectoire est une portion de **parabole**.

**Q4.** (0,75 point) Au sol, $z = 0$ : $t = \sqrt{\dfrac{2h}{g}} = \sqrt{\dfrac{2 \times 45}{9{,}81}} = 3{,}03\ \mathrm{s}$. $x = 12{,}0 \times 3{,}03 = 36\ \mathrm{m}$.

**Q5.** (0,75 point) Le poids est la seule force : l'énergie mécanique se conserve. $\dfrac{1}{2}mv_0^2 + mgh = \dfrac{1}{2}mv^2$, donc $v = \sqrt{v_0^2 + 2gh} = \sqrt{12{,}0^2 + 2 \times 9{,}81 \times 45} = 32\ \mathrm{m\cdot s^{-1}}$. C'est bien supérieur à $6\ \mathrm{m\cdot s^{-1}}$ : les médicaments seraient détruits.

**Q6.** (0,75 point) Forces : poids et frottement. Sur l'axe vertical descendant : $m\dfrac{\mathrm{d}v}{\mathrm{d}t} = mg - kv$, soit $\dfrac{\mathrm{d}v}{\mathrm{d}t} + \dfrac{k}{m}\,v = g$.

**Q7.** (0,5 point) À la vitesse limite, $\dfrac{\mathrm{d}v}{\mathrm{d}t} = 0$ : $v_{\lim} = \dfrac{mg}{k} = \dfrac{2{,}0 \times 9{,}81}{4{,}0} = 4{,}9\ \mathrm{m\cdot s^{-1}}$, inférieure à $6\ \mathrm{m\cdot s^{-1}}$ : le colis résiste.

**Q8.** (0,75 point) Première phase, $1{,}0\ \mathrm{s}$ de chute libre : le colis avance de $12{,}0 \times 1{,}0 = 12\ \mathrm{m}$ et descend de $\dfrac{1}{2} \times 9{,}81 \times 1{,}0^2 = 4{,}9\ \mathrm{m}$. Seconde phase : il reste $45 - 4{,}9 = 40{,}1\ \mathrm{m}$ à descendre à $4{,}9\ \mathrm{m\cdot s^{-1}}$, soit $8{,}2\ \mathrm{s}$, pendant lesquelles le vent le déplace de $3{,}0 \times 8{,}2 = 25\ \mathrm{m}$. Distance totale : environ **37 m**. Regard critique : le vent change avec l'altitude et le passage à la vitesse limite n'est pas immédiat ; il faut prévoir une zone d'atterrissage assez large.`,
    },
    {
      titre: "Une gourde qui garde le thé chaud", points: 4.5,
      notions: ["Premier principe de la thermodynamique", "Transferts thermiques"],
      enonce: R`Une gourde isotherme est formée de deux parois d'acier brillant séparées par du vide. Le fabricant annonce : « plus de 55 °C pendant 8 heures ». On y verse du thé à $\theta_0 = 85\ ^{\circ}\mathrm{C}$, puis on la ferme. L'air extérieur reste à $\theta_e = 20\ ^{\circ}\mathrm{C}$. Une sonde enregistre la température $\theta(t)$ du thé.

${gourde}

**Données :** capacité thermique de l'ensemble {gourde et thé} : $C = 2{,}2 \times 10^{3}\ \mathrm{J\cdot K^{-1}}$ ; le flux thermique cédé à l'air est $\Phi = \dfrac{\theta - \theta_e}{R_{th}}$, où $R_{th}$ est la résistance thermique de la gourde.

**Q1.** Citer les trois modes de transfert thermique. Indiquer celui ou ceux que limitent le vide, puis les parois brillantes.

**Q2.** À l'aide du premier principe de la thermodynamique, montrer que la température du thé vérifie $\dfrac{\mathrm{d}\theta}{\mathrm{d}t} + \dfrac{\theta}{\tau} = \dfrac{\theta_e}{\tau}$ et donner l'expression de $\tau$.

**Q3.** Vérifier que $\theta(t) = \theta_e + (\theta_0 - \theta_e)\,e^{-t/\tau}$ est solution de cette équation et respecte la condition initiale.

**Q4.** Déterminer graphiquement la valeur de $\tau$ en expliquant la méthode.

**Q5.** En déduire la résistance thermique de la gourde.

**Q6.** L'annonce du fabricant est-elle vérifiée ? Répondre par un calcul, puis proposer une raison qui pourrait expliquer l'écart.`,
      corrige: R`**Q1.** (0,75 point) Conduction, convection et rayonnement. Le vide supprime presque entièrement la **conduction** et la **convection**, qui ont besoin de matière. Les parois brillantes limitent le **rayonnement**.

**Q2.** (1 point) Le système {gourde et thé} est au repos et ne reçoit pas de travail : $\Delta U = Q$. Pendant une petite durée $\mathrm{d}t$ : $C\,\mathrm{d}\theta = -\Phi\,\mathrm{d}t = -\dfrac{\theta - \theta_e}{R_{th}}\,\mathrm{d}t$. Donc $\dfrac{\mathrm{d}\theta}{\mathrm{d}t} + \dfrac{\theta}{R_{th}C} = \dfrac{\theta_e}{R_{th}C}$, avec $\tau = R_{th}\,C$.

**Q3.** (0,5 point) $\dfrac{\mathrm{d}\theta}{\mathrm{d}t} = -\dfrac{\theta_0 - \theta_e}{\tau}\,e^{-t/\tau}$ et $\dfrac{\theta}{\tau} = \dfrac{\theta_e}{\tau} + \dfrac{\theta_0 - \theta_e}{\tau}\,e^{-t/\tau}$ : la somme vaut bien $\dfrac{\theta_e}{\tau}$. À $t = 0$, $\theta = \theta_e + \theta_0 - \theta_e = \theta_0$.

**Q4.** (1 point) À $t = \tau$, l'écart de température n'est plus que $37\ \%$ de l'écart initial : $\theta(\tau) = 20 + 0{,}37 \times 65 = 44\ ^{\circ}\mathrm{C}$. On lit $\tau \approx 12\ \mathrm{h}$. (On peut aussi tracer la tangente à l'origine, qui coupe la droite $\theta = 20\ ^{\circ}\mathrm{C}$ à $t = \tau$.)

**Q5.** (0,5 point) $\tau = 12 \times 3\,600 = 4{,}3 \times 10^{4}\ \mathrm{s}$, donc $R_{th} = \dfrac{\tau}{C} = \dfrac{4{,}3 \times 10^{4}}{2{,}2 \times 10^{3}} = 20\ \mathrm{K\cdot W^{-1}}$.

**Q6.** (0,75 point) $\theta = 55\ ^{\circ}\mathrm{C}$ quand $e^{-t/\tau} = \dfrac{55 - 20}{85 - 20}$, soit $t = 12 \times \ln\dfrac{65}{35} = 7{,}4\ \mathrm{h}$, ce que confirme le graphique. L'annonce de 8 heures n'est **pas tout à fait vérifiée** dans ces conditions. Le fabricant a pu partir d'eau bouillante, d'une gourde préchauffée ou d'une pièce plus chaude : avec $\theta_0 = 95\ ^{\circ}\mathrm{C}$, on trouve $9{,}1\ \mathrm{h}$.`,
    },
  ],
};
