// Épreuve type de spécialité physique-chimie, sujet original (format 2027 : 3 h 30, 18 points + 2 points de langue).
import { R, graphe, svg, ligne, texte, fleche, COULEURS as C } from "../../problemes-pc.js";

const fontaine = (() => {
  let s = `<rect x="40" y="40" width="130" height="50" fill="#cfe0f5" stroke="${C.noir}" stroke-width="1.5"/>` + texte(105, 30, "réservoir") + `<circle cx="48" cy="40" r="3" fill="${C.rouge}"/>` + texte(30, 38, "A", C.rouge);
  s += ligne(105, 90, 105, 215, C.noir, 6) + ligne(105, 215, 300, 215, C.noir, 6) + ligne(300, 215, 312, 194, C.noir, 6) + `<circle cx="313" cy="192" r="3" fill="${C.rouge}"/>` + texte(299, 190, "B", C.rouge, "end");
  const p = Array.from({ length: 31 }, (_, i) => { const x = i * 5.5; return `${(313 + x).toFixed(1)},${(192 - (1.732 * x - 0.0105 * x * x)).toFixed(1)}`; }).join(" ");
  s += `<polyline points="${p}" fill="none" stroke="${C.bleu}" stroke-width="2.4"/>` + fleche(20, 192, 20, 40, C.vert) + texte(26, 120, "H", C.vert, "start") + ligne(290, 192, 520, 192, "#676b78", 1, 'stroke-dasharray="6 4"') + texte(505, 184, "bassin", "#676b78");
  return svg(540, 235, s, "Réservoir placé en hauteur, dont la surface libre porte le point A, relié par un tuyau à une buse inclinée, au point B, d'où sort un jet d'eau en forme de parabole ; H est la différence de hauteur entre A et B");
})();
const etalon = graphe({ x: [0, 0.08, 0.01], y: [0, 1, 0.1], noms: ["concentration en ions cuivre II (mol/L)", "absorbance"], alt: "Droite d'étalonnage passant par l'origine : absorbance selon la concentration en ions cuivre deux ; elle atteint 0,96 pour 0,08 mole par litre", courbes: [{ f: (c) => 12 * c }], points: [[0.01, 0.12], [0.02, 0.24], [0.04, 0.48], [0.06, 0.72], [0.08, 0.96]] });
const charge = graphe({ x: [0, 1, 0.1], y: [0, 6, 1], noms: ["temps (ms)", "tension aux bornes du capteur (V)"], alt: "Tension aux bornes du capteur sec pendant la charge, de 0 à 1 milliseconde ; elle tend vers 5 volts", courbes: [{ f: (t) => 5 * (1 - Math.exp(-t / 0.12)) }], reperes: [[0, 5, 1, 5]] });

export default {
  titre: "Sujet type 3 : une fontaine, du cuivre et de la pluie",
  duree: 210,
  calculatrice: "L'usage de la calculatrice avec mode examen actif est autorisé.",
  langue: 2,
  consignes: "Le sujet comporte trois exercices indépendants. Toute démarche, même incomplète, est valorisée si elle est clairement expliquée.",
  exercices: [
    {
      titre: "La fontaine du village", points: 8,
      notions: ["Écoulement d’un fluide", "Mouvement dans un champ uniforme", "Intensité sonore"],
      enonce: R`Une commune restaure une fontaine alimentée par un réservoir ouvert. L'eau descend dans un tuyau et sort par une buse inclinée, au point $B$. La surface libre du réservoir (point $A$) est à la hauteur $H = 3{,}0\ \mathrm{m}$ au-dessus de la buse.

${fontaine}

**Données :**

- aire de la surface libre du réservoir : $S_A = 2{,}0\ \mathrm{m^2}$ ; aire de la section de la buse : $S_B = 3{,}0\ \mathrm{cm^2}$ ;
- masse volumique de l'eau : $\rho = 1{,}00 \times 10^{3}\ \mathrm{kg\cdot m^{-3}}$ ; $g = 9{,}81\ \mathrm{m\cdot s^{-2}}$ ;
- relation de Bernoulli, le long d'une ligne de courant, pour un fluide incompressible en régime permanent et sans frottement : $P + \rho g z + \dfrac{1}{2}\rho v^2 = \text{constante}$ ;
- intensité sonore de référence : $I_0 = 1{,}0 \times 10^{-12}\ \mathrm{W\cdot m^{-2}}$.

### 1. La sortie de l'eau

**Q1.** Justifier, à l'aide de la conservation du débit volumique, que la vitesse de l'eau à la surface du réservoir est négligeable devant la vitesse de sortie $v_B$.

**Q2.** Montrer que $v_B = \sqrt{2gH}$ et calculer sa valeur.

**Q3.** Calculer le débit volumique théorique, en litres par seconde.

**Q4.** On recueille $90\ \mathrm{L}$ d'eau en $45\ \mathrm{s}$. Comparer au résultat précédent et proposer une explication.

### 2. Le jet d'eau

La vitesse réelle de sortie est $v_0 = 6{,}7\ \mathrm{m\cdot s^{-1}}$ et le jet fait un angle $\alpha = 60^{\circ}$ avec l'horizontale. On suit une petite masse d'eau à partir de $B$, pris comme origine du repère $(B\,;\,x,\,z)$, l'axe $(Bz)$ étant vertical vers le haut. L'action de l'air est négligée.

**Q5.** Établir les équations horaires $x(t)$ et $z(t)$ du mouvement.

**Q6.** Déterminer la hauteur maximale atteinte par l'eau au-dessus de la buse.

**Q7.** La surface du bassin est au même niveau que la buse. Son bord se trouve à $4{,}5\ \mathrm{m}$ de la buse, dans la direction du jet. L'eau retombe-t-elle dans le bassin ?

### 3. Le bruit de la fontaine

À $2{,}0\ \mathrm{m}$ du point de chute, le niveau d'intensité sonore est de $58\ \mathrm{dB}$. Le son est supposé émis de la même façon dans toutes les directions : l'intensité est inversement proportionnelle au carré de la distance.

**Q8.** Calculer le niveau d'intensité sonore à la fenêtre d'une maison située à $20\ \mathrm{m}$.

**Q9.** La commune envisage d'installer une seconde fontaine identique à côté de la première. Quel serait le nouveau niveau à la fenêtre ?

### 4. Le coût de fonctionnement

**Q10.** *Question ouverte.* Une pompe électrique remonte en continu l'eau du bassin vers le réservoir, de sorte que le débit soit de $2{,}0\ \mathrm{L\cdot s^{-1}}$. Son rendement est de $55\ \%$. La fontaine fonctionne $12\ \mathrm{h}$ par jour toute l'année et le kilowattheure coûte $0{,}20$ €. Estimer le coût annuel de l'électricité.`,
      corrige: R`**Q1.** (0,5 point) Le débit se conserve : $S_A v_A = S_B v_B$, donc $\dfrac{v_A}{v_B} = \dfrac{3{,}0 \times 10^{-4}}{2{,}0} = 1{,}5 \times 10^{-4}$ : $v_A$ est négligeable.

**Q2.** (1 point) Bernoulli entre $A$ et $B$, tous deux à la pression atmosphérique : $P_{atm} + \rho g z_A + 0 = P_{atm} + \rho g z_B + \dfrac{1}{2}\rho v_B^2$. Avec $z_A - z_B = H$ : $v_B = \sqrt{2gH} = \sqrt{2 \times 9{,}81 \times 3{,}0} = 7{,}7\ \mathrm{m\cdot s^{-1}}$.

**Q3.** (0,5 point) $D_v = S_B v_B = 3{,}0 \times 10^{-4} \times 7{,}67 = 2{,}3 \times 10^{-3}\ \mathrm{m^3\cdot s^{-1}} = 2{,}3\ \mathrm{L\cdot s^{-1}}$.

**Q4.** (0,5 point) Débit réel : $\dfrac{90}{45} = 2{,}0\ \mathrm{L\cdot s^{-1}}$, soit $13\ \%$ de moins. La relation de Bernoulli néglige les **frottements** de l'eau dans le tuyau et la buse, qui dissipent une partie de l'énergie.

**Q5.** (1 point) Seul le poids agit : $\vec a = \vec g$. $v_x = v_0\cos\alpha$ et $v_z = -gt + v_0\sin\alpha$. Puis $x(t) = v_0\cos\alpha\;t$ et $z(t) = -\dfrac{1}{2}gt^2 + v_0\sin\alpha\;t$.

**Q6.** (1 point) Au sommet, $v_z = 0$ : $t_S = \dfrac{v_0\sin\alpha}{g} = \dfrac{6{,}7 \times \sin 60^{\circ}}{9{,}81} = 0{,}59\ \mathrm{s}$. $z_S = \dfrac{(v_0\sin\alpha)^2}{2g} = \dfrac{5{,}80^2}{19{,}62} = 1{,}7\ \mathrm{m}$.

**Q7.** (1 point) L'eau revient à $z = 0$ à $t = \dfrac{2v_0\sin\alpha}{g} = 1{,}18\ \mathrm{s}$. $x = v_0\cos\alpha \times t = 3{,}35 \times 1{,}18 = 4{,}0\ \mathrm{m} < 4{,}5\ \mathrm{m}$ : l'eau retombe **dans le bassin**, avec seulement $50\ \mathrm{cm}$ de marge ; un peu de vent suffirait à mouiller les passants.

**Q8.** (0,75 point) La distance est multipliée par 10, l'intensité est divisée par 100 : le niveau baisse de $10\log 100 = 20\ \mathrm{dB}$. $L = 58 - 20 = 38\ \mathrm{dB}$.

**Q9.** (0,5 point) Les intensités s'ajoutent : $2I$, donc $L' = 38 + 10\log 2 = 41\ \mathrm{dB}$, et non $76\ \mathrm{dB}$.

**Q10.** (1,25 point) Chaque seconde, la pompe élève $2{,}0\ \mathrm{kg}$ d'eau d'au moins $3{,}0\ \mathrm{m}$. Puissance utile : $P_u = \rho\,D_v\,g\,H = 2{,}0 \times 9{,}81 \times 3{,}0 = 59\ \mathrm{W}$. Puissance électrique : $\dfrac{59}{0{,}55} = 107\ \mathrm{W}$. Durée annuelle : $12 \times 365 = 4\,380\ \mathrm{h}$. Énergie : $0{,}107 \times 4\,380 = 469\ \mathrm{kW\cdot h}$. Coût : $469 \times 0{,}20 \approx$ **94 € par an**. C'est une estimation basse : on a négligé les frottements dans le tuyau de remontée.`,
    },
    {
      titre: "Recouvrir une pièce de cuivre", points: 5.5,
      notions: ["Électrolyse", "Sens d’évolution spontanée et piles", "Analyse d’un système par des méthodes physiques"],
      enonce: R`Un atelier recouvre des pièces d'acier d'une fine couche de cuivre pour les décorer. La pièce est plongée dans une solution de sulfate de cuivre II (ions $\mathrm{Cu^{2+}}$ et $\mathrm{SO_4^{2-}}$) et reliée à un générateur. L'autre électrode est une plaque de cuivre.

**Données :**

- $F = 9{,}65 \times 10^{4}\ \mathrm{C\cdot mol^{-1}}$ ; $M(\mathrm{Cu}) = 63{,}5\ \mathrm{g\cdot mol^{-1}}$ ; masse volumique du cuivre : $8{,}96\ \mathrm{g\cdot cm^{-3}}$ ;
- couples : $\mathrm{Cu^{2+}/Cu}$ et $\mathrm{Fe^{2+}/Fe}$ ;
- surface de la pièce : $S = 40\ \mathrm{cm^2}$ ; intensité du courant : $I = 0{,}80\ \mathrm{A}$ ; durée : $45\ \mathrm{min}$.

### 1. L'électrolyse

**Q1.** Faire un schéma légendé du montage : générateur, sens du courant et des électrons, anode, cathode. Écrire les réactions aux électrodes et dire à quelle borne la pièce est reliée.

**Q2.** Montrer que la masse de cuivre déposée attendue est $m = 0{,}71\ \mathrm{g}$.

**Q3.** En déduire l'épaisseur de la couche, supposée uniforme. Comparer à l'épaisseur d'un cheveu, environ $70\ \mathrm{\mu m}$.

**Q4.** Expliquer pourquoi la concentration en ions $\mathrm{Cu^{2+}}$ du bain ne varie pas.

**Q5.** La pièce, séchée, a gagné $0{,}68\ \mathrm{g}$. Quel pourcentage du courant a servi au dépôt ?

### 2. Le contrôle du bain

Pour contrôler la concentration du bain, on le dilue 10 fois et on mesure son absorbance à $800\ \mathrm{nm}$, dans la même cuve que celle qui a servi à tracer la droite d'étalonnage. On trouve $A = 0{,}60$.

${etalon}

**Q6.** Nommer la loi vérifiée par ce graphique. Déterminer la concentration du bain en ions $\mathrm{Cu^{2+}}$. Pourquoi a-t-il fallu le diluer ?

### 3. Que se passe-t-il sans générateur ?

Un apprenti plonge la pièce d'acier, qu'on assimile à du fer, dans le bain **sans** la relier au générateur. Un dépôt rouge, peu solide, apparaît aussitôt. Pour la réaction $\mathrm{Cu^{2+}(aq) + Fe(s) \rightleftarrows Cu(s) + Fe^{2+}(aq)}$, la constante d'équilibre vaut environ $10^{26}$.

**Q7.** À l'aide du critère d'évolution spontanée, interpréter cette observation, sachant que le bain ne contient au départ pas d'ions $\mathrm{Fe^{2+}}$.`,
      corrige: R`**Q1.** (1 point) La pièce est la **cathode**, reliée à la borne **négative** : $\mathrm{Cu^{2+}(aq) + 2\,e^- \rightarrow Cu(s)}$ (réduction). La plaque de cuivre est l'**anode**, reliée à la borne positive : $\mathrm{Cu(s) \rightarrow Cu^{2+}(aq) + 2\,e^-}$ (oxydation). Le courant sort de la borne positive et entre dans la plaque ; dans les fils, les électrons circulent en sens inverse, vers la pièce.

**Q2.** (1 point) $Q = I\,\Delta t = 0{,}80 \times 45 \times 60 = 2{,}16 \times 10^{3}\ \mathrm{C}$. $n(\mathrm{e^-}) = \dfrac{Q}{F} = 2{,}24 \times 10^{-2}\ \mathrm{mol}$. $n(\mathrm{Cu}) = \dfrac{n(\mathrm{e^-})}{2} = 1{,}12 \times 10^{-2}\ \mathrm{mol}$. $m = 1{,}12 \times 10^{-2} \times 63{,}5 = 0{,}71\ \mathrm{g}$.

**Q3.** (0,75 point) $V = \dfrac{0{,}71}{8{,}96} = 7{,}9 \times 10^{-2}\ \mathrm{cm^3}$. $e = \dfrac{V}{S} = \dfrac{7{,}9 \times 10^{-2}}{40} = 2{,}0 \times 10^{-3}\ \mathrm{cm} = 20\ \mathrm{\mu m}$, trois à quatre fois moins qu'un cheveu.

**Q4.** (0,5 point) Pour deux électrons échangés, un ion $\mathrm{Cu^{2+}}$ disparaît à la cathode et un ion $\mathrm{Cu^{2+}}$ se forme à l'anode : le bilan est nul. C'est la plaque de cuivre qui s'use.

**Q5.** (0,5 point) $\dfrac{0{,}68}{0{,}71} = 96\ \%$. Le reste a pu produire du dihydrogène, ou une partie du dépôt s'est détachée.

**Q6.** (1,25 point) L'absorbance est proportionnelle à la concentration : c'est la **loi de Beer-Lambert**. On lit, pour $A = 0{,}60$, $c = 0{,}050\ \mathrm{mol\cdot L^{-1}}$ (ou par le calcul : coefficient directeur $\dfrac{0{,}96}{0{,}080} = 12\ \mathrm{L\cdot mol^{-1}}$). Le bain est 10 fois plus concentré : $0{,}50\ \mathrm{mol\cdot L^{-1}}$. Sans dilution, l'absorbance vaudrait environ $6$ : elle sortirait du domaine de la droite d'étalonnage et de celui où la loi, valable pour des solutions diluées, et l'appareil sont fiables.

**Q7.** (0,5 point) $Q_{r,i} = \dfrac{[\mathrm{Fe^{2+}}]_i}{[\mathrm{Cu^{2+}}]_i} = 0 < K$ : le système évolue spontanément dans le sens direct. Le fer réduit les ions cuivre et du cuivre se dépose. $K$ étant très grande, la transformation est quasi totale. Le dépôt est de mauvaise qualité : l'atelier relie donc la pièce au générateur avant de la plonger.`,
    },
    {
      titre: "Un détecteur de pluie pour essuie-glaces", points: 4.5,
      notions: ["Circuit RC"],
      enonce: R`Certains essuie-glaces se déclenchent seuls. Leur capteur se comporte comme un condensateur dont la capacité augmente quand des gouttes d'eau se posent sur le pare-brise. Il est placé en série avec un conducteur ohmique de résistance $R = 1{,}0\ \mathrm{M\Omega}$ et une source idéale de tension $E = 5{,}0\ \mathrm{V}$. Le capteur est déchargé, puis on ferme l'interrupteur à $t = 0$.

Un microcontrôleur mesure la durée $t_s$ au bout de laquelle la tension $u_C$ aux bornes du capteur atteint $\dfrac{2}{3}E$. Il décharge ensuite le capteur et recommence.

La courbe ci-dessous est obtenue avec un capteur **sec**.

${charge}

**Q1.** Établir l'équation différentielle vérifiée par la tension $u_C(t)$ pendant la charge.

**Q2.** Vérifier que $u_C(t) = E\,(1 - e^{-t/\tau})$ est la solution qui convient, et donner l'expression de $\tau$.

**Q3.** Déterminer graphiquement la valeur de $\tau$. En déduire la capacité du capteur sec.

**Q4.** La capacité d'un condensateur plan est $C = \dfrac{\varepsilon\,S}{d}$. Des grandeurs $\varepsilon$, $S$ et $d$, laquelle est modifiée par la présence d'eau entre les armatures ou près d'elles ? Dans quel sens ?

**Q5.** Montrer que $t_s = \tau\ln 3$. Calculer $t_s$ pour le capteur sec.

**Q6.** Sous une pluie battante, la capacité du capteur atteint $480\ \mathrm{pF}$. On admet qu'elle augmente proportionnellement à la surface mouillée. Le constructeur veut déclencher les essuie-glaces dès que le quart de la surface est mouillé. Quelle durée seuil doit-il programmer ?`,
      corrige: R`**Q1.** (1 point) Loi des mailles : $E = u_R + u_C$. Loi d'Ohm : $u_R = R\,i$, et $i = C\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$. Donc $RC\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t} + u_C = E$.

**Q2.** (0,75 point) $\dfrac{\mathrm{d}u_C}{\mathrm{d}t} = \dfrac{E}{\tau}\,e^{-t/\tau}$. On remplace : $\dfrac{RC}{\tau}\,E\,e^{-t/\tau} + E - E\,e^{-t/\tau} = E$, vrai à tout instant si $\tau = RC$. De plus $u_C(0) = E(1 - 1) = 0$ : le capteur est bien déchargé au départ.

**Q3.** (1 point) À $t = \tau$, $u_C = 0{,}63\,E = 3{,}2\ \mathrm{V}$ : on lit $\tau \approx 0{,}12\ \mathrm{ms}$. $C = \dfrac{\tau}{R} = \dfrac{1{,}2 \times 10^{-4}}{1{,}0 \times 10^{6}} = 1{,}2 \times 10^{-10}\ \mathrm{F} = 120\ \mathrm{pF}$.

**Q4.** (0,5 point) La géométrie ($S$ et $d$) ne change pas. C'est la **permittivité** $\varepsilon$ du milieu isolant qui change : celle de l'eau est beaucoup plus grande que celle de l'air, donc la capacité augmente.

**Q5.** (0,75 point) $E\,(1 - e^{-t_s/\tau}) = \dfrac{2}{3}E$ donne $e^{-t_s/\tau} = \dfrac{1}{3}$, donc $t_s = \tau\ln 3 = 0{,}12 \times 1{,}10 = 0{,}13\ \mathrm{ms}$.

**Q6.** (0,5 point) Au quart de la surface mouillée : $C = 120 + \dfrac{480 - 120}{4} = 210\ \mathrm{pF}$. $\tau = 2{,}1 \times 10^{-4}\ \mathrm{s}$ et $t_s = 2{,}1 \times 10^{-4} \times \ln 3 = 2{,}3 \times 10^{-4}\ \mathrm{s} = 0{,}23\ \mathrm{ms}$. Il faut déclencher si la durée mesurée dépasse $0{,}23\ \mathrm{ms}$.`,
    },
  ],
};
