// Épreuve type bac n° 1 : sujet original, format de la session 2027.
import { repere, schema, COULEURS } from "../../college-maths.js";
const T = String.raw;

const pave = schema({
  points: { A: [70, 200], B: [330, 200], D: [130, 160], C: [390, 160], E: [70, 80], F: [330, 80], H: [130, 40], G: [390, 40] },
  segments: ["AB", "BC", "AE", "BF", "CG", "EF", "FG", "GH", "HE", "BE"], pointilles: ["AD", "DC", "DH", "BD", "DE"], places: { F: [-14, 16], D: [16, -8] },
  alt: "Pavé droit ABCDEFGH en perspective cavalière avec le triangle BDE",
});

export default {
  titre: "Épreuve type n° 1", duree: 240, langue: 2,
  calculatrice: "L'usage de la calculatrice est autorisé.",
  exercices: [
    {
      titre: "Un plan dans un pavé droit", points: 4,
      notions: ["Vecteurs, droites et plans de l’espace", "Orthogonalité et distances dans l’espace", "Représentations paramétriques et équations cartésiennes"],
      enonce: T`On considère un pavé droit $ABCDEFGH$ tel que $AB = 4$, $AD = 2$ et $AE = 2$.
${pave}
L'espace est muni d'un repère orthonormé d'origine $A$ dans lequel $B(4\,;0\,;0)$, $D(0\,;2\,;0)$ et $E(0\,;0\,;2)$.

**1. a.** Montrer que le vecteur $\vec{n}(1\,;2\,;2)$ est normal au plan $(BDE)$.

**b.** En déduire une équation cartésienne du plan $(BDE)$.

**2. a.** Donner une représentation paramétrique de la droite $(AG)$.

**b.** Déterminer les coordonnées du point $K$, intersection de la droite $(AG)$ et du plan $(BDE)$.

**c.** La droite $(AG)$ est-elle perpendiculaire au plan $(BDE)$ ? Justifier.

**3. a.** Calculer le volume du tétraèdre $ABDE$.

**b.** Calculer la distance du point $A$ au plan $(BDE)$, puis en déduire l'aire du triangle $BDE$.

**4.** Un point $M$ se déplace sur le segment $[AG]$. Pour quelles positions de $M$ le triangle $BMD$ est-il rectangle en $M$ ?

*Dans cette question, toute trace de recherche, même incomplète, sera prise en compte.*

On rappelle que le volume d'un tétraèdre est égal à $\dfrac{1}{3} \times \text{aire d'une base} \times \text{hauteur associée}$.`,
      corrige: T`**1. a.** (0,5 point) $\overrightarrow{BD}(-4\,;2\,;0)$ et $\overrightarrow{BE}(-4\,;0\,;2)$ ne sont pas colinéaires. $\vec{n}\cdot\overrightarrow{BD} = -4 + 4 + 0 = 0$ et $\vec{n}\cdot\overrightarrow{BE} = -4 + 0 + 4 = 0$. Le vecteur $\vec{n}$ est orthogonal à deux vecteurs non colinéaires du plan $(BDE)$ : il est normal à ce plan.

**b.** (0,5 point) Le plan a une équation de la forme $x + 2y + 2z + d = 0$. Le point $B(4\,;0\,;0)$ lui appartient, donc $d = -4$. Une équation est $x + 2y + 2z - 4 = 0$.

**2. a.** (0,25 point) $G(4\,;2\,;2)$ et $\overrightarrow{AG}(4\,;2\,;2)$. Une représentation paramétrique de $(AG)$ est $\begin{cases} x = 4t \\ y = 2t \\ z = 2t \end{cases}$ avec $t \in \mathbb{R}$.

**b.** (0,5 point) On remplace dans l'équation du plan : $4t + 4t + 4t - 4 = 0$, donc $t = \dfrac{1}{3}$. Le point d'intersection est $K\left(\dfrac{4}{3}\,;\dfrac{2}{3}\,;\dfrac{2}{3}\right)$.

**c.** (0,25 point) Non. Le vecteur $\overrightarrow{AG}(4\,;2\,;2)$ n'est pas colinéaire à $\vec{n}(1\,;2\,;2)$, car leurs coordonnées ne sont pas proportionnelles.

**3. a.** (0,5 point) Le triangle $ABD$ est rectangle en $A$ et a pour aire $\dfrac{4 \times 2}{2} = 4$. La hauteur associée est $AE = 2$. Le volume est $V = \dfrac{1}{3} \times 4 \times 2 = \dfrac{8}{3}$.

**b.** (0,75 point) La distance de $A(0\,;0\,;0)$ au plan est $\dfrac{|0 + 0 + 0 - 4|}{\sqrt{1^2 + 2^2 + 2^2}} = \dfrac{4}{3}$. On calcule le même volume avec la base $BDE$ : $\dfrac{8}{3} = \dfrac{1}{3} \times \mathcal{A} \times \dfrac{4}{3}$, donc $\mathcal{A} = 6$.

On peut aussi retrouver la distance avec le projeté orthogonal de $A$ sur le plan, de coordonnées $\left(\dfrac{4}{9}\,;\dfrac{8}{9}\,;\dfrac{8}{9}\right)$.

**4.** (0,75 point) Un point $M$ de $[AG]$ a pour coordonnées $(4t\,;2t\,;2t)$ avec $t \in [0\,;1]$. On a $\overrightarrow{MB}(4 - 4t\,;-2t\,;-2t)$ et $\overrightarrow{MD}(-4t\,;2 - 2t\,;-2t)$.

$\overrightarrow{MB}\cdot\overrightarrow{MD} = -4t(4 - 4t) - 2t(2 - 2t) + 4t^2 = 24t^2 - 20t = 4t(6t - 5)$.

Le triangle est rectangle en $M$ si, et seulement si, ce produit est nul, c'est-à-dire $t = 0$ ou $t = \dfrac{5}{6}$. Il y a deux positions : le point $A$, et le point de coordonnées $\left(\dfrac{10}{3}\,;\dfrac{5}{3}\,;\dfrac{5}{3}\right)$. Dans les deux cas, $M$ est distinct de $B$ et de $D$.`,
    },
    {
      titre: "Le contrôle des batteries", points: 5,
      notions: ["Succession d’épreuves indépendantes, schéma de Bernoulli", "Sommes de variables aléatoires", "Concentration, loi des grands nombres", "Fonction logarithme"],
      enonce: T`Une entreprise fabrique des batteries de vélos électriques dans deux ateliers. L'atelier A produit $60\,\%$ des batteries et l'atelier B produit les autres. On constate que $3\,\%$ des batteries de l'atelier A et $5{,}5\,\%$ des batteries de l'atelier B ont un défaut.

*Les probabilités seront arrondies à $10^{-3}$ si nécessaire.*

### Partie A

On choisit une batterie au hasard dans la production. On note $A$ l'évènement « la batterie vient de l'atelier A » et $D$ l'évènement « la batterie a un défaut ».

**1.** Représenter la situation par un arbre pondéré.

**2.** Montrer que $P(D) = 0{,}04$.

**3.** La batterie choisie a un défaut. Quelle est la probabilité qu'elle vienne de l'atelier A ? Les évènements $A$ et $D$ sont-ils indépendants ?

### Partie B

On prélève au hasard $50$ batteries. La production est assez grande pour assimiler ce prélèvement à un tirage avec remise. On note $X$ le nombre de batteries qui ont un défaut dans ce lot.

**1.** Justifier que $X$ suit une loi binomiale et donner ses paramètres.

**2.** Calculer $P(X = 0)$, puis $P(X \leqslant 2)$.

**3.** Combien de batteries faut-il prélever, au minimum, pour que la probabilité d'en trouver au moins une avec un défaut soit supérieure ou égale à $0{,}95$ ?

### Partie C

**1.** Une batterie sans défaut rapporte $60$ € à l'entreprise. Une batterie avec un défaut lui coûte $90$ €. On note $G$ le gain algébrique, en euros, pour une batterie. Calculer $E(G)$, puis l'espérance du gain total pour un lot de $50$ batteries.

**2.** Un client veut vérifier lui-même la proportion de $4\,\%$. Il prélève $n$ batteries dans les mêmes conditions et note $F_n$ la fréquence des batteries qui ont un défaut. On rappelle que $E(F_n) = 0{,}04$ et $V(F_n) = \dfrac{0{,}04 \times 0{,}96}{n}$.

Déterminer un entier $n$ à partir duquel on est certain que la probabilité que $F_n$ s'écarte de $0{,}04$ d'au moins $0{,}01$ est inférieure ou égale à $0{,}05$. Commenter ce résultat.`,
      corrige: T`### Partie A

**1.** (0,5 point) Premier niveau : $A$ avec la probabilité $0{,}6$ et $\overline{A}$ avec la probabilité $0{,}4$. Second niveau : à partir de $A$, $D$ avec $0{,}03$ et $\overline{D}$ avec $0{,}97$ ; à partir de $\overline{A}$, $D$ avec $0{,}055$ et $\overline{D}$ avec $0{,}945$.

**2.** (0,5 point) $A$ et $\overline{A}$ forment une partition de l'univers. D'après la formule des probabilités totales, $P(D) = 0{,}6 \times 0{,}03 + 0{,}4 \times 0{,}055 = 0{,}018 + 0{,}022 = 0{,}04$.

**3.** (0,5 point) $P_D(A) = \dfrac{P(A \cap D)}{P(D)} = \dfrac{0{,}018}{0{,}04} = 0{,}45$. Comme $P_D(A) \neq P(A) = 0{,}6$, les évènements $A$ et $D$ ne sont pas indépendants.

### Partie B

**1.** (0,5 point) On répète $50$ fois, de façon identique et indépendante, une épreuve qui a deux issues : la batterie a un défaut (probabilité $0{,}04$) ou non. $X$ compte les succès, donc $X$ suit la loi binomiale $\mathcal{B}(50\,;0{,}04)$.

**2.** (0,5 point) $P(X = 0) = 0{,}96^{50} \approx 0{,}130$. À la calculatrice, $P(X \leqslant 2) \approx 0{,}677$.

**3.** (0,75 point) Pour $n$ batteries, la probabilité d'en trouver au moins une avec un défaut est $1 - 0{,}96^n$. On résout $1 - 0{,}96^n \geqslant 0{,}95$, soit $0{,}96^n \leqslant 0{,}05$. La fonction $\ln$ est croissante : $n\ln(0{,}96) \leqslant \ln(0{,}05)$. Comme $\ln(0{,}96) < 0$, on obtient $n \geqslant \dfrac{\ln(0{,}05)}{\ln(0{,}96)} \approx 73{,}4$. Il faut prélever au moins $74$ batteries.

### Partie C

**1.** (0,75 point) $E(G) = 60 \times 0{,}96 - 90 \times 0{,}04 = 57{,}6 - 3{,}6 = 54$. Le gain total est la somme des gains des $50$ batteries. Par linéarité de l'espérance, son espérance est $50 \times 54 = 2\,700$ €.

**2.** (1 point) D'après l'inégalité de Bienaymé-Tchebychev, $P(|F_n - 0{,}04| \geqslant 0{,}01) \leqslant \dfrac{V(F_n)}{0{,}01^2} = \dfrac{0{,}0384}{0{,}0001\,n} = \dfrac{384}{n}$.

Il suffit que $\dfrac{384}{n} \leqslant 0{,}05$, c'est-à-dire $n \geqslant 7\,680$.

Ce nombre est très grand pour un client. L'inégalité donne une garantie valable pour toute variable aléatoire, mais elle est peu précise : un échantillon plus petit suffirait sans doute.`,
    },
    {
      titre: "Une suite qui approche vite sa limite", points: 4,
      notions: ["Suites", "Compléments sur la dérivation", "Fonction logarithme"],
      enonce: T`On considère la suite $(u_n)$ définie par $u_0 = 0$ et, pour tout entier naturel $n$, $u_{n+1} = \dfrac{3u_n + 4}{u_n + 3}$.

On note $f$ la fonction définie sur $[0\,;+\infty[$ par $f(x) = \dfrac{3x + 4}{x + 3}$.

**1.** Calculer $u_1$ et $u_2$. Donner les résultats sous forme de fractions irréductibles.

**2. a.** Étudier les variations de $f$ sur $[0\,;+\infty[$.

**b.** Démontrer par récurrence que, pour tout entier naturel $n$, $0 \leqslant u_n \leqslant u_{n+1} \leqslant 2$.

**c.** En déduire que la suite $(u_n)$ converge, puis déterminer sa limite.

**3.** On veut mesurer la vitesse de cette convergence. Pour tout entier naturel $n$, on pose $v_n = \dfrac{u_n - 2}{u_n + 2}$.

**a.** Démontrer que la suite $(v_n)$ est géométrique de raison $\dfrac{1}{5}$.

**b.** En déduire que, pour tout entier naturel $n$, $u_n = \dfrac{2(5^n - 1)}{5^n + 1}$.

**4.** On considère la fonction Python suivante.

~~~python
def rang(e):
    u = 0
    n = 0
    while 2 - u > e:
        u = (3*u + 4) / (u + 3)
        n = n + 1
    return n
~~~

Quelle valeur renvoie l'appel ${"`rang(10**(-6))`"} ? Justifier par un calcul.`,
      corrige: T`**1.** (0,5 point) $u_1 = \dfrac{4}{3}$ et $u_2 = \dfrac{3 \times \frac{4}{3} + 4}{\frac{4}{3} + 3} = \dfrac{8}{\frac{13}{3}} = \dfrac{24}{13}$.

**2. a.** (0,5 point) $f$ est dérivable sur $[0\,;+\infty[$ et $f'(x) = \dfrac{3(x + 3) - (3x + 4)}{(x + 3)^2} = \dfrac{5}{(x+3)^2} > 0$. La fonction $f$ est strictement croissante.

**b.** (0,75 point) *Initialisation.* $u_0 = 0$ et $u_1 = \dfrac{4}{3}$, donc $0 \leqslant u_0 \leqslant u_1 \leqslant 2$.

*Hérédité.* Soit $n$ un entier naturel tel que $0 \leqslant u_n \leqslant u_{n+1} \leqslant 2$. Comme $f$ est croissante, $f(0) \leqslant f(u_n) \leqslant f(u_{n+1}) \leqslant f(2)$. Or $f(0) = \dfrac{4}{3} \geqslant 0$ et $f(2) = \dfrac{10}{5} = 2$. Donc $0 \leqslant u_{n+1} \leqslant u_{n+2} \leqslant 2$.

La propriété est vraie pour $n = 0$ et héréditaire : elle est vraie pour tout entier naturel $n$.

**c.** (0,5 point) La suite est croissante et majorée par $2$ : elle converge vers un réel $\ell$ de $[0\,;2]$. Comme $f$ est continue sur $[0\,;2]$, $\ell = f(\ell)$, soit $\ell(\ell + 3) = 3\ell + 4$, donc $\ell^2 = 4$. Comme $\ell \geqslant 0$, $\ell = 2$.

**3. a.** (0,5 point) $u_{n+1} - 2 = \dfrac{3u_n + 4 - 2u_n - 6}{u_n + 3} = \dfrac{u_n - 2}{u_n + 3}$ et $u_{n+1} + 2 = \dfrac{5u_n + 10}{u_n + 3} = \dfrac{5(u_n + 2)}{u_n + 3}$. En divisant, $v_{n+1} = \dfrac{u_n - 2}{5(u_n + 2)} = \dfrac{1}{5}v_n$.

**b.** (0,5 point) $v_0 = -1$, donc $v_n = -\dfrac{1}{5^n}$. De $v_n(u_n + 2) = u_n - 2$, on tire $u_n(1 - v_n) = 2(1 + v_n)$, donc $u_n = \dfrac{2\left(1 - \frac{1}{5^n}\right)}{1 + \frac{1}{5^n}} = \dfrac{2(5^n - 1)}{5^n + 1}$.

**4.** (0,75 point) La fonction renvoie le plus petit entier $n$ tel que $2 - u_n \leqslant 10^{-6}$. Or $2 - u_n = \dfrac{2(5^n + 1) - 2(5^n - 1)}{5^n + 1} = \dfrac{4}{5^n + 1}$.

La condition devient $5^n + 1 \geqslant 4 \times 10^6$, soit $n \geqslant \dfrac{\ln(3\,999\,999)}{\ln 5} \approx 9{,}4$. L'appel renvoie $10$.`,
    },
    {
      titre: "Une courbe et sa droite voisine", points: 5,
      notions: ["Fonction logarithme", "Limites des fonctions", "Continuité des fonctions", "Compléments sur la dérivation", "Calcul intégral"],
      enonce: T`On considère la fonction $f$ définie sur $]0\,;+\infty[$ par $f(x) = x - \dfrac{\ln x}{x}$. On note $\mathcal{C}$ sa courbe représentative et $\Delta$ la droite d'équation $y = x$, dans un repère orthonormé.
${repere({ x: [0, 6], y: [0, 6], ux: 52, uy: 40, courbes: [{ f: (x) => x - Math.log(x) / x, couleur: COULEURS.bleu, nom: "C", en: 3, decal: [10, 14] }, { f: (x) => x, couleur: COULEURS.rouge, nom: "Δ", en: 5.2, decal: [-16, -8] }], alt: "Courbe C de la fonction f et droite Δ d'équation y = x" })}
### Partie A : étude d'une fonction auxiliaire

On pose, pour tout $x > 0$, $g(x) = x^2 - 1 + \ln x$.

**1.** Étudier les variations de $g$ sur $]0\,;+\infty[$.

**2.** Calculer $g(1)$, puis donner le signe de $g(x)$ selon les valeurs de $x$.

### Partie B : étude de la fonction

**1.** Déterminer les limites de $f$ en $0$ et en $+\infty$.

**2.** Montrer que, pour tout $x > 0$, $f'(x) = \dfrac{g(x)}{x^2}$. En déduire les variations de $f$.

**3.** Montrer que l'équation $f(x) = 2$ a exactement deux solutions. Donner un encadrement d'amplitude $10^{-2}$ de la plus grande, notée $\beta$.

### Partie C : écart entre la courbe et la droite

**1.** Étudier la position relative de $\mathcal{C}$ et de $\Delta$.

**2.** Pour $x \geqslant 1$, on note $M$ le point de $\mathcal{C}$ d'abscisse $x$ et $N$ le point de $\Delta$ de même abscisse. Quelle est la plus grande valeur de la distance $MN$ ?

**3.** Soit $a$ un réel supérieur à $1$. On note $\mathcal{A}(a)$ l'aire, en unités d'aire, du domaine compris entre $\mathcal{C}$, $\Delta$ et les droites d'équations $x = 1$ et $x = a$. Exprimer $\mathcal{A}(a)$ en fonction de $a$.

**4.** Une élève affirme : « La distance $MN$ tend vers $0$ quand $x$ tend vers $+\infty$, donc l'aire $\mathcal{A}(a)$ ne peut pas dépasser une certaine valeur. » A-t-elle raison ? Justifier.`,
      corrige: T`### Partie A

**1.** (0,5 point) $g$ est dérivable sur $]0\,;+\infty[$ et $g'(x) = 2x + \dfrac{1}{x} > 0$. La fonction $g$ est strictement croissante.

**2.** (0,5 point) $g(1) = 1 - 1 + 0 = 0$. Comme $g$ est strictement croissante, $g(x) < 0$ sur $]0\,;1[$ et $g(x) > 0$ sur $]1\,;+\infty[$.

### Partie B

**1.** (0,75 point) En $0$ : $\ln x \to -\infty$ et $\dfrac{1}{x} \to +\infty$, donc $\dfrac{\ln x}{x} \to -\infty$ et $f(x) \to +\infty$. En $+\infty$ : par croissances comparées, $\dfrac{\ln x}{x} \to 0$, donc $f(x) \to +\infty$.

**2.** (0,5 point) $f'(x) = 1 - \dfrac{\frac{1}{x} \times x - \ln x}{x^2} = \dfrac{x^2 - 1 + \ln x}{x^2} = \dfrac{g(x)}{x^2}$. Le signe de $f'(x)$ est celui de $g(x)$ : $f$ est strictement décroissante sur $]0\,;1]$ et strictement croissante sur $[1\,;+\infty[$. Son minimum est $f(1) = 1$.

**3.** (0,75 point) Sur $]0\,;1]$, $f$ est continue et strictement décroissante, de limite $+\infty$ en $0$, et $f(1) = 1 < 2$. D'après le corollaire du théorème des valeurs intermédiaires, l'équation $f(x) = 2$ a une unique solution dans $]0\,;1]$. De même, $f$ est continue et strictement croissante de $1$ à $+\infty$ sur $[1\,;+\infty[$ : il y a une unique solution $\beta$ dans cet intervalle. En tout, il y a deux solutions.

À la calculatrice, $f(2{,}36) \approx 1{,}996$ et $f(2{,}37) \approx 2{,}006$, donc $2{,}36 < \beta < 2{,}37$.

### Partie C

**1.** (0,5 point) $f(x) - x = -\dfrac{\ln x}{x}$, du signe opposé à celui de $\ln x$. La courbe est au-dessus de $\Delta$ sur $]0\,;1[$ et en dessous sur $]1\,;+\infty[$. Elles se coupent au point d'abscisse $1$.

**2.** (0,5 point) Pour $x \geqslant 1$, $MN = \dfrac{\ln x}{x} = d(x)$ et $d'(x) = \dfrac{1 - \ln x}{x^2}$, positif sur $[1\,;\mathrm{e}]$ et négatif ensuite. La distance est maximale pour $x = \mathrm{e}$ et vaut $\dfrac{1}{\mathrm{e}}$.

**3.** (0,5 point) $\mathcal{A}(a) = \displaystyle\int_1^a \dfrac{\ln x}{x}\,\mathrm{d}x$. La fonction $x \mapsto \dfrac{1}{x} \times \ln x$ est de la forme $u'u$, donc une primitive est $\dfrac{(\ln x)^2}{2}$. Ainsi $\mathcal{A}(a) = \dfrac{(\ln a)^2}{2}$.

**4.** (0,5 point) Elle a tort. La distance $MN$ tend bien vers $0$, mais $\mathcal{A}(a) = \dfrac{(\ln a)^2}{2}$ tend vers $+\infty$ quand $a$ tend vers $+\infty$. L'aire finit donc par dépasser n'importe quelle valeur. Par exemple, elle vaut $2$ pour $a = \mathrm{e}^2$ et $50$ pour $a = \mathrm{e}^{10}$.`,
    },
  ],
};
