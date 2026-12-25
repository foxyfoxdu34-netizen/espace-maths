// Épreuve type bac n° 4 : sujet original, format de la session 2027.
import { repere, schema, COULEURS } from "../../college-maths.js";
const T = String.raw;

const cube = schema({
  points: { A: [60, 230], B: [220, 230], D: [130, 180], C: [290, 180], E: [60, 70], F: [220, 70], H: [130, 20], G: [290, 20] },
  segments: ["AB", "BC", "AE", "BF", "CG", "EF", "FG", "GH", "HE"], pointilles: ["AD", "DC", "DH", "BH"], places: { F: [-14, 16], D: [16, -8] },
  alt: "Cube ABCDEFGH en perspective cavalière avec la diagonale [BH]",
});

export default {
  titre: "Épreuve type n° 4", duree: 240, langue: 2,
  calculatrice: "L'usage de la calculatrice est autorisé.",
  exercices: [
    {
      titre: "Trois modèles pour un étang", points: 5,
      notions: ["Suites", "Primitives, équations différentielles", "Fonction logarithme", "Compléments sur la dérivation"],
      enonce: T`Une association gère un étang qui contient $2\,500$ truites au début de l'année 2026. Elle étudie trois modèles d'évolution de cette population.

### Partie A : un modèle avec apport

Chaque année, $20\,\%$ des truites disparaissent et l'association en ajoute $300$. On note $u_n$ le nombre de truites au début de l'année $2026 + n$. Ainsi $u_0 = 2\,500$.

**1.** Justifier que, pour tout entier naturel $n$, $u_{n+1} = 0{,}8u_n + 300$.

**2. a.** On pose $v_n = u_n - 1\,500$. Montrer que la suite $(v_n)$ est géométrique et en déduire que $u_n = 1\,500 + 1\,000 \times 0{,}8^n$.

**b.** Déterminer la limite de $(u_n)$ et l'interpréter.

**3.** En quelle année la population passera-t-elle pour la première fois sous $1\,600$ truites ?

### Partie B : un modèle continu

On cherche une fonction $y$, définie sur $[0\,;+\infty[$, solution d'une équation différentielle $y' = ay + b$, telle que $y(0) = 2\,500$ et $\lim\limits_{t \to +\infty} y(t) = 1\,500$, où $a$ est un réel strictement négatif et $b$ un réel.

**1.** Montrer que $y(t) = 1\,500 + 1\,000\,\mathrm{e}^{at}$.

**2.** Pour quelle valeur de $a$ les deux modèles donnent-ils le même nombre de truites pour tout entier naturel $n$ ?

### Partie C : un modèle sans apport

L'association arrête les apports. Une maladie a réduit la population à $400$ truites. On note $w_n$ le nombre de truites, **en milliers**, $n$ années plus tard. On admet que $w_0 = 0{,}4$ et que $w_{n+1} = f(w_n)$, avec $f(x) = \dfrac{x(3 - x)}{2}$.

**1.** Montrer que $f$ est croissante sur $[0\,;1]$.

**2.** Démontrer par récurrence que, pour tout entier naturel $n$, $0 \leqslant w_n \leqslant w_{n+1} \leqslant 1$.

**3.** En déduire que la suite $(w_n)$ converge et déterminer sa limite. Qu'en conclure pour l'étang ?`,
      corrige: T`### Partie A

**1.** (0,25 point) Perdre $20\,\%$ revient à multiplier par $0{,}8$. On ajoute ensuite $300$ truites : $u_{n+1} = 0{,}8u_n + 300$.

**2. a.** (0,75 point) $v_{n+1} = 0{,}8u_n + 300 - 1\,500 = 0{,}8u_n - 1\,200 = 0{,}8(u_n - 1\,500) = 0{,}8v_n$. La suite $(v_n)$ est géométrique de raison $0{,}8$ et de premier terme $v_0 = 1\,000$. Donc $v_n = 1\,000 \times 0{,}8^n$ et $u_n = 1\,500 + 1\,000 \times 0{,}8^n$.

**b.** (0,5 point) $-1 < 0{,}8 < 1$, donc $0{,}8^n \to 0$ et $u_n \to 1\,500$. À long terme, la population se stabilise autour de $1\,500$ truites.

**3.** (0,5 point) $u_n < 1\,600$ équivaut à $0{,}8^n < 0{,}1$, soit $n > \dfrac{\ln(0{,}1)}{\ln(0{,}8)} \approx 10{,}3$, car $\ln(0{,}8) < 0$. Le plus petit entier est $n = 11$ : ce sera au début de l'année $2037$.

### Partie B

**1.** (0,75 point) Les solutions de $y' = ay + b$ sont les fonctions $t \mapsto C\mathrm{e}^{at} - \dfrac{b}{a}$. Comme $a < 0$, $\mathrm{e}^{at} \to 0$ et la limite est $-\dfrac{b}{a} = 1\,500$. Enfin, $y(0) = C + 1\,500 = 2\,500$ donne $C = 1\,000$. Donc $y(t) = 1\,500 + 1\,000\,\mathrm{e}^{at}$.

**2.** (0,5 point) On veut $\mathrm{e}^{an} = 0{,}8^n$ pour tout $n$. Pour $n = 1$, $\mathrm{e}^a = 0{,}8$, donc $a = \ln(0{,}8) \approx -0{,}223$. Réciproquement, avec cette valeur, $\mathrm{e}^{an} = (\mathrm{e}^a)^n = 0{,}8^n$ pour tout $n$.

### Partie C

**1.** (0,25 point) $f(x) = \dfrac{3x - x^2}{2}$ et $f'(x) = \dfrac{3 - 2x}{2}$, positif sur $[0\,;1]$. La fonction $f$ est croissante sur $[0\,;1]$.

**2.** (0,75 point) *Initialisation.* $w_0 = 0{,}4$ et $w_1 = \dfrac{0{,}4 \times 2{,}6}{2} = 0{,}52$, donc $0 \leqslant w_0 \leqslant w_1 \leqslant 1$.

*Hérédité.* Si $0 \leqslant w_n \leqslant w_{n+1} \leqslant 1$, alors, $f$ étant croissante sur $[0\,;1]$, $f(0) \leqslant f(w_n) \leqslant f(w_{n+1}) \leqslant f(1)$. Or $f(0) = 0$ et $f(1) = 1$. Donc $0 \leqslant w_{n+1} \leqslant w_{n+2} \leqslant 1$.

La propriété est vraie pour $n = 0$ et héréditaire, donc vraie pour tout entier naturel $n$.

**3.** (0,75 point) $(w_n)$ est croissante et majorée par $1$ : elle converge vers un réel $\ell$. Comme $f$ est continue, $\ell = \dfrac{\ell(3 - \ell)}{2}$, soit $\ell(1 - \ell) = 0$. Donc $\ell = 0$ ou $\ell = 1$. La suite est croissante, donc $\ell \geqslant w_0 = 0{,}4$ et $\ell = 1$. Même sans apport, la population remonte et s'approche de $1\,000$ truites.`,
    },
    {
      titre: "Que vaut une alarme ?", points: 4,
      notions: ["Succession d’épreuves indépendantes, schéma de Bernoulli", "Compléments sur la dérivation"],
      enonce: T`Un logiciel surveille des messages électroniques et signale ceux qu'il juge frauduleux. On note $p$ la proportion de messages réellement frauduleux, avec $0 < p < 1$. On sait que :

- le logiciel signale un message frauduleux avec la probabilité $0{,}95$ ;
- il signale à tort un message normal avec la probabilité $0{,}1$.

On choisit un message au hasard. On note $F$ l'évènement « le message est frauduleux » et $S$ l'évènement « le message est signalé ».

**1.** Dans cette question, $p = 0{,}1$.

**a.** Calculer $P(S)$.

**b.** Montrer que la probabilité qu'un message signalé soit frauduleux est environ $0{,}514$. Que penser de ce logiciel ?

**2. a.** Dans le cas général, montrer que $P_S(F) = \dfrac{0{,}95p}{0{,}85p + 0{,}1}$.

**b.** On note $h(p)$ cette expression. Étudier les variations de $h$ sur $]0\,;1[$ et interpréter le résultat.

**c.** À partir de quelle proportion $p$ de messages frauduleux un message signalé a-t-il au moins $90\,\%$ de chances d'être frauduleux ? Arrondir au centième.

**3.** On revient au cas $p = 0{,}1$. On installe un second logiciel, identique au premier. On admet que, pour un message frauduleux comme pour un message normal, les décisions des deux logiciels sont indépendantes. Un message est bloqué lorsque les **deux** logiciels le signalent.

**a.** Calculer la probabilité qu'un message bloqué soit frauduleux. Arrondir au millième.

**b.** Quel est l'inconvénient de cette méthode ? Donner un calcul à l'appui.

**4.** Une entreprise reçoit $20$ messages frauduleux, de façon indépendante. Quelle est la probabilité qu'au moins deux d'entre eux ne soient pas bloqués par la méthode de la question 3 ? Arrondir au millième.`,
      corrige: T`**1. a.** (0,5 point) $P(S) = 0{,}1 \times 0{,}95 + 0{,}9 \times 0{,}1 = 0{,}095 + 0{,}09 = 0{,}185$.

**b.** (0,5 point) $P_S(F) = \dfrac{0{,}095}{0{,}185} \approx 0{,}514$. Près d'un message signalé sur deux est normal. Un signalement ne suffit donc pas pour supprimer un message.

**2. a.** (0,5 point) $P(S) = 0{,}95p + 0{,}1(1 - p) = 0{,}85p + 0{,}1$ et $P(F \cap S) = 0{,}95p$. D'où la formule.

**b.** (0,5 point) $h'(p) = \dfrac{0{,}95(0{,}85p + 0{,}1) - 0{,}95p \times 0{,}85}{(0{,}85p + 0{,}1)^2} = \dfrac{0{,}095}{(0{,}85p + 0{,}1)^2} > 0$. La fonction $h$ est strictement croissante : plus la fraude est fréquente, plus un signalement est fiable.

**c.** (0,5 point) $\dfrac{0{,}95p}{0{,}85p + 0{,}1} \geqslant 0{,}9$ équivaut à $0{,}95p \geqslant 0{,}765p + 0{,}09$, car le dénominateur est positif. Donc $p \geqslant \dfrac{0{,}09}{0{,}185} \approx 0{,}49$. Il faut que près de la moitié des messages soient frauduleux.

**3. a.** (0,5 point) Un message frauduleux est bloqué avec la probabilité $0{,}95^2 = 0{,}9025$ et un message normal avec la probabilité $0{,}1^2 = 0{,}01$. La probabilité cherchée est $\dfrac{0{,}1 \times 0{,}9025}{0{,}1 \times 0{,}9025 + 0{,}9 \times 0{,}01} = \dfrac{0{,}09025}{0{,}09925} \approx 0{,}909$.

**b.** (0,5 point) On laisse passer plus de messages frauduleux : la probabilité qu'un message frauduleux ne soit pas bloqué est $1 - 0{,}9025 = 0{,}0975$, contre $0{,}05$ avec un seul logiciel.

**4.** (0,5 point) On note $Y$ le nombre de messages frauduleux non bloqués. $Y$ suit la loi $\mathcal{B}(20\,;0{,}0975)$. $P(Y \geqslant 2) = 1 - P(Y = 0) - P(Y = 1) = 1 - 0{,}9025^{20} - 20 \times 0{,}0975 \times 0{,}9025^{19} \approx 0{,}594$.`,
    },
    {
      titre: "Un hexagone dans un cube", points: 4,
      notions: ["Vecteurs, droites et plans de l’espace", "Orthogonalité et distances dans l’espace", "Représentations paramétriques et équations cartésiennes"],
      enonce: T`On considère un cube $ABCDEFGH$ d'arête $1$ et le repère orthonormé $\left(A\,;\overrightarrow{AB}, \overrightarrow{AD}, \overrightarrow{AE}\right)$.
${cube}
On note $\Omega$ le milieu du segment $[BH]$ et $\mathcal{P}$ le plan qui passe par $\Omega$ et qui est perpendiculaire à la droite $(BH)$.

**1. a.** Donner les coordonnées de $B$, $H$ et $\Omega$.

**b.** Montrer qu'une équation cartésienne de $\mathcal{P}$ est $-x + y + z = \dfrac{1}{2}$.

**c.** Montrer que tout point $M$ du plan $\mathcal{P}$ vérifie $MB = MH$.

**2. a.** Donner une représentation paramétrique de la droite $(EF)$ et déterminer son point d'intersection $I$ avec $\mathcal{P}$.

**b.** Vérifier que $I$ est le milieu du segment $[EF]$.

On admet que le plan $\mathcal{P}$ coupe aussi les arêtes $[FG]$, $[CG]$, $[CD]$, $[AD]$ et $[AE]$ en leurs milieux, notés respectivement $J$, $K$, $L$, $M$ et $N$.

**3. a.** Calculer $\Omega I$, $\Omega J$ et $IJ$. En déduire la nature du triangle $\Omega IJ$.

**b.** On admet que l'hexagone $IJKLMN$ est régulier. Montrer que son aire est $\dfrac{3\sqrt{3}}{4}$.

**4.** Calculer le volume de la pyramide de sommet $B$ et de base $IJKLMN$. Quelle fraction du volume du cube représente-t-elle ?`,
      corrige: T`**1. a.** (0,5 point) $B(1\,;0\,;0)$, $H(0\,;1\,;1)$ et $\Omega\left(\dfrac{1}{2}\,;\dfrac{1}{2}\,;\dfrac{1}{2}\right)$.

**b.** (0,5 point) $\overrightarrow{BH}(-1\,;1\,;1)$ est normal à $\mathcal{P}$. Une équation est donc $-x + y + z + d = 0$. Avec $\Omega$ : $-\dfrac{1}{2} + \dfrac{1}{2} + \dfrac{1}{2} + d = 0$, donc $d = -\dfrac{1}{2}$.

**c.** (0,5 point) Si $M \in \mathcal{P}$, la droite $(\Omega M)$ est orthogonale à $(BH)$ (ou $M = \Omega$). D'après le théorème de Pythagore, $MB^2 = M\Omega^2 + \Omega B^2$ et $MH^2 = M\Omega^2 + \Omega H^2$. Comme $\Omega B = \Omega H$, on a $MB = MH$.

**2. a.** (0,5 point) $E(0\,;0\,;1)$ et $F(1\,;0\,;1)$. La droite $(EF)$ a pour représentation $\begin{cases} x = t \\ y = 0 \\ z = 1 \end{cases}$ avec $t \in \mathbb{R}$. On remplace dans l'équation de $\mathcal{P}$ : $-t + 0 + 1 = \dfrac{1}{2}$, donc $t = \dfrac{1}{2}$ et $I\left(\dfrac{1}{2}\,;0\,;1\right)$.

**b.** (0,25 point) Le milieu de $[EF]$ a pour coordonnées $\left(\dfrac{0 + 1}{2}\,;0\,;1\right)$ : c'est bien $I$.

**3. a.** (0,75 point) $J$ est le milieu de $[FG]$, donc $J\left(1\,;\dfrac{1}{2}\,;1\right)$. On calcule $\Omega I = \sqrt{0 + \dfrac{1}{4} + \dfrac{1}{4}} = \dfrac{\sqrt{2}}{2}$, $\Omega J = \sqrt{\dfrac{1}{4} + 0 + \dfrac{1}{4}} = \dfrac{\sqrt{2}}{2}$ et $IJ = \sqrt{\dfrac{1}{4} + \dfrac{1}{4} + 0} = \dfrac{\sqrt{2}}{2}$. Le triangle $\Omega IJ$ est équilatéral.

**b.** (0,5 point) L'hexagone régulier est formé de $6$ triangles équilatéraux de côté $a = \dfrac{\sqrt{2}}{2}$. L'aire d'un tel triangle est $\dfrac{a \times \frac{a\sqrt{3}}{2}}{2} = \dfrac{a^2\sqrt{3}}{4} = \dfrac{\sqrt{3}}{8}$. L'aire de l'hexagone est $6 \times \dfrac{\sqrt{3}}{8} = \dfrac{3\sqrt{3}}{4}$.

**4.** (0,5 point) La droite $(B\Omega)$ est perpendiculaire au plan de base, donc la hauteur est $B\Omega = \dfrac{BH}{2} = \dfrac{\sqrt{3}}{2}$. Le volume est $\dfrac{1}{3} \times \dfrac{3\sqrt{3}}{4} \times \dfrac{\sqrt{3}}{2} = \dfrac{3}{8}$. La pyramide occupe les trois huitièmes du cube, dont le volume est $1$.`,
    },
    {
      titre: "Un logo entre deux courbes", points: 5,
      notions: ["Fonction logarithme", "Compléments sur la dérivation", "Limites des fonctions", "Calcul intégral"],
      enonce: T`Une graphiste dessine un logo à partir de deux courbes. On considère les fonctions $f$ et $g$ définies sur $]0\,;+\infty[$ par $f(x) = (\ln x)^2$ et $g(x) = \ln x$. On note $\mathcal{C}_f$ et $\mathcal{C}_g$ leurs courbes dans un repère orthonormé.
${repere({ x: [0, 8], y: [-2, 5], ux: 44, uy: 36, courbes: [{ f: (x) => Math.log(x) ** 2, couleur: COULEURS.bleu, nom: "Cf", en: 7, decal: [-8, -12] }, { f: Math.log, couleur: COULEURS.rouge, nom: "Cg", en: 7 }], alt: "Courbes des fonctions f et g" })}
### Partie A : étude de la fonction $f$

**1.** Déterminer les limites de $f$ en $0$ et en $+\infty$.

**2.** Calculer $f'(x)$ et dresser le tableau de variations de $f$.

**3.** Montrer que $f''(x) = \dfrac{2(1 - \ln x)}{x^2}$. Étudier la convexité de $f$ et donner les coordonnées de son point d'inflexion.

### Partie B : le logo

Le logo est le domaine compris entre $\mathcal{C}_g$ et $\mathcal{C}_f$, entre leurs deux points d'intersection.

**1.** Déterminer les abscisses des points d'intersection de $\mathcal{C}_f$ et $\mathcal{C}_g$, puis la position relative des deux courbes entre ces points.

**2.** On mesure la hauteur du logo à l'abscisse $x$ par $g(x) - f(x)$. Quelle est sa hauteur maximale ?

**3. a.** Montrer que la fonction $x \mapsto x\ln x - x$ est une primitive de la fonction $\ln$ sur $]0\,;+\infty[$.

**b.** À l'aide d'une intégration par parties, montrer que $\displaystyle\int_1^{\mathrm{e}} (\ln x)^2\,\mathrm{d}x = \mathrm{e} - 2$.

**c.** En déduire l'aire exacte du logo, en unités d'aire.

### Partie C : des tangentes

La graphiste veut tracer des tangentes à $\mathcal{C}_f$ qui partent d'un point $R(0\,;b)$ de l'axe des ordonnées, où $b$ est un réel. Selon les valeurs de $b$, combien peut-elle en tracer ?

*Dans cette partie, toute trace de recherche, même incomplète, sera prise en compte.*`,
      corrige: T`### Partie A

**1.** (0,5 point) En $0$, $\ln x \to -\infty$, donc $(\ln x)^2 \to +\infty$. En $+\infty$, $\ln x \to +\infty$, donc $(\ln x)^2 \to +\infty$.

**2.** (0,5 point) $f'(x) = \dfrac{2\ln x}{x}$, du signe de $\ln x$. La fonction $f$ décroît sur $]0\,;1]$ et croît sur $[1\,;+\infty[$. Son minimum est $f(1) = 0$.

**3.** (0,75 point) $f''(x) = \dfrac{\frac{2}{x} \times x - 2\ln x}{x^2} = \dfrac{2(1 - \ln x)}{x^2}$, positif sur $]0\,;\mathrm{e}]$ et négatif sur $[\mathrm{e}\,;+\infty[$. Donc $f$ est convexe sur $]0\,;\mathrm{e}]$ et concave sur $[\mathrm{e}\,;+\infty[$. Le point d'inflexion a pour coordonnées $(\mathrm{e}\,;1)$.

### Partie B

**1.** (0,5 point) $f(x) = g(x)$ équivaut à $\ln x\,(\ln x - 1) = 0$, donc $x = 1$ ou $x = \mathrm{e}$. Entre $1$ et $\mathrm{e}$, $0 < \ln x < 1$, donc $(\ln x)^2 < \ln x$ : $\mathcal{C}_g$ est au-dessus de $\mathcal{C}_f$.

**2.** (0,5 point) On pose $X = \ln x$, avec $X \in [0\,;1]$. La hauteur est $X - X^2$, un trinôme maximal pour $X = \dfrac{1}{2}$, donc pour $x = \sqrt{\mathrm{e}}$. La hauteur maximale est $\dfrac{1}{2} - \dfrac{1}{4} = \dfrac{1}{4}$.

**3. a.** (0,25 point) La dérivée de $x\ln x - x$ est $\ln x + x \times \dfrac{1}{x} - 1 = \ln x$.

**b.** (0,75 point) On pose $u(x) = (\ln x)^2$ et $v'(x) = 1$, donc $u'(x) = \dfrac{2\ln x}{x}$ et $v(x) = x$. Alors $\displaystyle\int_1^{\mathrm{e}} (\ln x)^2\,\mathrm{d}x = \left[x(\ln x)^2\right]_1^{\mathrm{e}} - 2\int_1^{\mathrm{e}} \ln x\,\mathrm{d}x = \mathrm{e} - 2\left[x\ln x - x\right]_1^{\mathrm{e}} = \mathrm{e} - 2(0 + 1) = \mathrm{e} - 2$.

**c.** (0,25 point) L'aire est $\displaystyle\int_1^{\mathrm{e}} \ln x\,\mathrm{d}x - \int_1^{\mathrm{e}} (\ln x)^2\,\mathrm{d}x = 1 - (\mathrm{e} - 2) = 3 - \mathrm{e}$, soit environ $0{,}28$ unité d'aire.

### Partie C

(1 point) La tangente à $\mathcal{C}_f$ au point d'abscisse $a > 0$ a pour équation $y = \dfrac{2\ln a}{a}(x - a) + (\ln a)^2$. Elle passe par $R(0\,;b)$ si, et seulement si, $b = (\ln a)^2 - 2\ln a = (\ln a - 1)^2 - 1$.

On pose $X = \ln a$, qui peut prendre toute valeur réelle, une seule fois. On cherche donc le nombre de solutions de $(X - 1)^2 = b + 1$.

- Si $b < -1$ : aucune tangente.
- Si $b = -1$ : une seule, au point d'inflexion, car $X = 1$ donne $a = \mathrm{e}$.
- Si $b > -1$ : deux tangentes. Par exemple, depuis l'origine ($b = 0$), les points de contact ont pour abscisses $1$ et $\mathrm{e}^2$.`,
    },
  ],
};
