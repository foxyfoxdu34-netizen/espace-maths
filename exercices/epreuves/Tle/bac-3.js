// Épreuve type bac n° 3 : sujet original sans calculatrice, format de la session 2027.
import { repere, schema, COULEURS } from "../../college-maths.js";
const T = String.raw;
const c60 = Math.cos(1), s60 = Math.sin(1), O = [130, 130], r = 100;

export default {
  titre: "Épreuve type n° 3 (sans calculatrice)", duree: 240, langue: 2,
  calculatrice: "L'usage de la calculatrice est interdit. Les résultats seront donnés en valeur exacte.",
  exercices: [
    {
      titre: "Une suite d'intégrales et le nombre ln 2", points: 5,
      notions: ["Calcul intégral", "Suites", "Fonction logarithme"],
      enonce: T`Pour tout entier naturel $n$, on pose $I_n = \displaystyle\int_0^1 \dfrac{x^n}{1 + x}\,\mathrm{d}x$.

**1.** Calculer $I_0$.

**2. a.** Montrer que, pour tout entier naturel $n$, $I_n + I_{n+1} = \dfrac{1}{n+1}$.

**b.** En déduire les valeurs exactes de $I_1$ et de $I_2$.

**3. a.** Montrer que la suite $(I_n)$ est décroissante.

**b.** Montrer que, pour tout entier naturel $n$, $0 \leqslant I_n \leqslant \dfrac{1}{n+1}$. En déduire la limite de la suite $(I_n)$.

**4.** Pour tout entier $n \geqslant 1$, on pose $S_n = 1 - \dfrac{1}{2} + \dfrac{1}{3} - \dots + \dfrac{(-1)^{n-1}}{n}$.

**a.** Démontrer par récurrence que, pour tout entier $n \geqslant 1$, $S_n = \ln 2 - (-1)^n I_n$.

**b.** En déduire la limite de la suite $(S_n)$.

**5. a.** Compléter la fonction Python suivante pour qu'elle renvoie $S_n$.

~~~python
def somme(n):
    s = 0
    for k in range(1, ......):
        s = s + ......
    return s
~~~

**b.** Donner une valeur de $n$ pour laquelle on est certain que $S_n$ est une valeur approchée de $\ln 2$ à $10^{-2}$ près. Cette méthode est-elle efficace pour calculer $\ln 2$ avec dix décimales ?`,
      corrige: T`**1.** (0,5 point) $I_0 = \displaystyle\int_0^1 \dfrac{1}{1+x}\,\mathrm{d}x = \left[\ln(1+x)\right]_0^1 = \ln 2$.

**2. a.** (0,5 point) Par linéarité, $I_n + I_{n+1} = \displaystyle\int_0^1 \dfrac{x^n(1 + x)}{1+x}\,\mathrm{d}x = \int_0^1 x^n\,\mathrm{d}x = \left[\dfrac{x^{n+1}}{n+1}\right]_0^1 = \dfrac{1}{n+1}$.

**b.** (0,5 point) $I_1 = 1 - I_0 = 1 - \ln 2$ et $I_2 = \dfrac{1}{2} - I_1 = \ln 2 - \dfrac{1}{2}$.

**3. a.** (0,5 point) $I_{n+1} - I_n = \displaystyle\int_0^1 \dfrac{x^n(x - 1)}{1+x}\,\mathrm{d}x$. Sur $[0\,;1]$, $x^n \geqslant 0$, $x - 1 \leqslant 0$ et $1 + x > 0$ : la fonction intégrée est négative ou nulle, donc $I_{n+1} \leqslant I_n$.

**b.** (0,75 point) Sur $[0\,;1]$, $1 + x \geqslant 1$, donc $0 \leqslant \dfrac{x^n}{1+x} \leqslant x^n$. En intégrant, $0 \leqslant I_n \leqslant \displaystyle\int_0^1 x^n\,\mathrm{d}x = \dfrac{1}{n+1}$. Comme $\dfrac{1}{n+1} \to 0$, le théorème des gendarmes donne $I_n \to 0$.

**4. a.** (0,75 point) *Initialisation.* $S_1 = 1$ et $\ln 2 + I_1 = \ln 2 + 1 - \ln 2 = 1$ : l'égalité est vraie pour $n = 1$.

*Hérédité.* On suppose $S_n = \ln 2 - (-1)^n I_n$ pour un entier $n \geqslant 1$. Alors $S_{n+1} = S_n + \dfrac{(-1)^n}{n+1} = \ln 2 + (-1)^n\left(\dfrac{1}{n+1} - I_n\right) = \ln 2 + (-1)^n I_{n+1} = \ln 2 - (-1)^{n+1}I_{n+1}$.

La propriété est vraie pour $n = 1$ et héréditaire : elle est vraie pour tout $n \geqslant 1$.

**b.** (0,25 point) $|S_n - \ln 2| = I_n \to 0$, donc $(S_n)$ converge vers $\ln 2$.

**5. a.** (0,5 point) La boucle s'écrit ${"`for k in range(1, n + 1):`"} et l'instruction ${"`s = s + (-1)**(k - 1) / k`"}.

**b.** (0,75 point) $|S_n - \ln 2| = I_n \leqslant \dfrac{1}{n+1}$. Il suffit que $\dfrac{1}{n+1} \leqslant 10^{-2}$, donc $n = 99$ convient. Pour dix décimales, ce raisonnement demanderait environ $10^{10}$ termes, soit dix milliards : la méthode est très lente.`,
    },
    {
      titre: "Le plus grand triangle dans un cercle", points: 4,
      notions: ["Fonctions sinus et cosinus", "Compléments sur la dérivation", "Calcul intégral"],
      enonce: T`Dans un repère orthonormé d'origine $O$, on considère le cercle de centre $O$ et de rayon $1$, et le point $A(-1\,;0)$. Pour tout réel $x$ de $]0\,;\pi[$, on note $B$ le point du cercle de coordonnées $(\cos x\,;\sin x)$ et $C$ son symétrique par rapport à l'axe des abscisses.
${schema({ points: { A: [O[0] - r, O[1]], B: [O[0] + r * c60, O[1] - r * s60], C: [O[0] + r * c60, O[1] + r * s60], O }, segments: ["AB", "AC", "BC"], cercles: [["O", r]], pointilles: ["AO", "OB"], places: { O: [4, 16] }, alt: "Triangle isocèle ABC inscrit dans le cercle de centre O" })}
**1.** Montrer que l'aire du triangle $ABC$ est $\mathcal{A}(x) = \sin x\,(1 + \cos x)$.

**2. a.** Montrer que, pour tout $x$ de $]0\,;\pi[$, $\mathcal{A}'(x) = 2\cos^2 x + \cos x - 1$.

**b.** En déduire les variations de $\mathcal{A}$ sur $]0\,;\pi[$ et la valeur exacte de l'aire maximale.

**3.** Quelle est la nature du triangle $ABC$ quand son aire est maximale ? Justifier.

**4.** Calculer la valeur moyenne de la fonction $\mathcal{A}$ sur $[0\,;\pi]$.`,
      corrige: T`**1.** (0,75 point) $C(\cos x\,;-\sin x)$. La droite $(BC)$ est perpendiculaire à l'axe des abscisses et $BC = 2\sin x$, car $\sin x > 0$ sur $]0\,;\pi[$. La hauteur issue de $A$ est portée par l'axe des abscisses et mesure $\cos x - (-1) = 1 + \cos x$. L'aire est $\dfrac{2\sin x\,(1 + \cos x)}{2} = \sin x\,(1 + \cos x)$.

**2. a.** (0,75 point) $\mathcal{A}'(x) = \cos x\,(1 + \cos x) + \sin x \times (-\sin x) = \cos x + \cos^2 x - \sin^2 x$. Comme $\sin^2 x = 1 - \cos^2 x$, on obtient $\mathcal{A}'(x) = 2\cos^2 x + \cos x - 1$.

**b.** (1 point) On cherche le signe de $\mathcal{A}'(x)$. On pose $X = \cos x$. Quand $x$ parcourt $]0\,;\pi[$, $X$ parcourt $]-1\,;1[$.

On résout $2X^2 + X - 1 = 0$. Le discriminant est $\Delta = 1^2 - 4 \times 2 \times (-1) = 9$. Les solutions sont $X_1 = \dfrac{-1 - 3}{4} = -1$ et $X_2 = \dfrac{-1 + 3}{4} = \dfrac{1}{2}$. Le coefficient de $X^2$ est positif, donc le trinôme est négatif entre ses racines et positif à l'extérieur.

Sur $]-1\,;1[$, il est donc négatif pour $X < \dfrac{1}{2}$, nul pour $X = \dfrac{1}{2}$ et positif pour $X > \dfrac{1}{2}$.

La fonction cosinus est strictement décroissante sur $]0\,;\pi[$ et $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$, donc $\cos x > \dfrac{1}{2}$ équivaut à $x < \dfrac{\pi}{3}$. Ainsi $\mathcal{A}'(x) > 0$ sur $\left]0\,;\dfrac{\pi}{3}\right[$ et $\mathcal{A}'(x) < 0$ sur $\left]\dfrac{\pi}{3}\,;\pi\right[$.

La fonction $\mathcal{A}$ est croissante sur $\left]0\,;\dfrac{\pi}{3}\right]$ et décroissante sur $\left[\dfrac{\pi}{3}\,;\pi\right[$. L'aire maximale est $\mathcal{A}\left(\dfrac{\pi}{3}\right) = \dfrac{\sqrt{3}}{2} \times \dfrac{3}{2} = \dfrac{3\sqrt{3}}{4}$.

**3.** (0,75 point) Pour $x = \dfrac{\pi}{3}$, $B\left(\dfrac{1}{2}\,;\dfrac{\sqrt{3}}{2}\right)$. Donc $BC = \sqrt{3}$ et $AB = \sqrt{\left(\dfrac{3}{2}\right)^2 + \left(\dfrac{\sqrt{3}}{2}\right)^2} = \sqrt{\dfrac{9}{4} + \dfrac{3}{4}} = \sqrt{3}$. Par symétrie, $AC = AB$. Le triangle est équilatéral.

**4.** (0,75 point) $\mathcal{A}(x) = \sin x + \sin x\cos x$ a pour primitive $-\cos x + \dfrac{\sin^2 x}{2}$. Donc $\displaystyle\int_0^\pi \mathcal{A}(x)\,\mathrm{d}x = \left[-\cos x + \dfrac{\sin^2 x}{2}\right]_0^\pi = 1 + 1 = 2$. La valeur moyenne est $\dfrac{2}{\pi}$.`,
    },
    {
      titre: "Les délégations tirées au sort", points: 4,
      notions: ["Combinatoire et dénombrement", "Succession d’épreuves indépendantes, schéma de Bernoulli", "Sommes de variables aléatoires", "Concentration, loi des grands nombres"],
      enonce: T`Un conseil de jeunes est composé de $6$ filles et de $4$ garçons. Chaque semaine, on tire au sort une délégation de $3$ personnes parmi les $10$. On note $X$ le nombre de filles dans la délégation.

**1. a.** Combien y a-t-il de délégations possibles ?

**b.** Montrer que la probabilité que la délégation ne contienne que des filles est $\dfrac{1}{6}$.

**2. a.** Recopier et compléter le tableau de la loi de $X$.

| $k$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- |
| $P(X = k)$ | $\dfrac{1}{30}$ | … | … | $\dfrac{1}{6}$ |

**b.** Vérifier que $E(X) = \dfrac{9}{5}$ et que $V(X) = \dfrac{14}{25}$.

**3.** On observe les tirages au sort pendant $4$ semaines. Les tirages sont indépendants. Quelle est la probabilité que la délégation soit composée uniquement de filles au moins une fois ?

**4.** On observe maintenant $n$ semaines. On note $X_1, \dots, X_n$ le nombre de filles dans chaque délégation et $M_n = \dfrac{X_1 + \dots + X_n}{n}$.

**a.** Donner l'espérance et la variance de $M_n$.

**b.** À partir de quelle valeur de $n$ l'inégalité de Bienaymé-Tchebychev assure-t-elle que $P\left(\left|M_n - \dfrac{9}{5}\right| \geqslant \dfrac{1}{5}\right) \leqslant \dfrac{1}{10}$ ?

**5.** Après $200$ tirages, la moyenne observée est de $1{,}5$ fille par délégation. Un membre du conseil soupçonne que le tirage est truqué. Que peut-on lui répondre ?`,
      corrige: T`**1. a.** (0,25 point) L'ordre ne compte pas : il y a $\dbinom{10}{3} = \dfrac{10 \times 9 \times 8}{6} = 120$ délégations.

**b.** (0,25 point) Il y a $\dbinom{6}{3} = 20$ délégations de trois filles. Elles sont équiprobables, donc la probabilité est $\dfrac{20}{120} = \dfrac{1}{6}$.

**2. a.** (0,75 point) $P(X = 1) = \dfrac{6 \times \binom{4}{2}}{120} = \dfrac{36}{120} = \dfrac{3}{10}$ et $P(X = 2) = \dfrac{\binom{6}{2} \times 4}{120} = \dfrac{60}{120} = \dfrac{1}{2}$. On vérifie : $\dfrac{4 + 36 + 60 + 20}{120} = 1$.

**b.** (0,75 point) $E(X) = 1 \times \dfrac{3}{10} + 2 \times \dfrac{1}{2} + 3 \times \dfrac{1}{6} = \dfrac{3}{10} + 1 + \dfrac{1}{2} = \dfrac{9}{5}$.

$E(X^2) = \dfrac{3}{10} + 4 \times \dfrac{1}{2} + 9 \times \dfrac{1}{6} = \dfrac{3}{10} + 2 + \dfrac{3}{2} = \dfrac{19}{5}$. Donc $V(X) = \dfrac{19}{5} - \left(\dfrac{9}{5}\right)^2 = \dfrac{95 - 81}{25} = \dfrac{14}{25}$.

**3.** (0,5 point) Le nombre de délégations de trois filles en $4$ semaines suit la loi $\mathcal{B}\left(4\,;\dfrac{1}{6}\right)$. La probabilité cherchée est $1 - \left(\dfrac{5}{6}\right)^4 = 1 - \dfrac{625}{1296} = \dfrac{671}{1296}$.

**4. a.** (0,5 point) $E(M_n) = \dfrac{9}{5}$ et, comme les tirages sont indépendants, $V(M_n) = \dfrac{V(X)}{n} = \dfrac{14}{25n}$.

**b.** (0,5 point) La probabilité est majorée par $\dfrac{14}{25n} \times 25 = \dfrac{14}{n}$. On veut $\dfrac{14}{n} \leqslant \dfrac{1}{10}$, soit $n \geqslant 140$.

**5.** (0,5 point) L'écart avec l'espérance est $1{,}8 - 1{,}5 = 0{,}3$. Pour $n = 200$, si le tirage est équitable, $P(|M_{200} - 1{,}8| \geqslant 0{,}3) \leqslant \dfrac{14}{25 \times 200 \times 0{,}09} = \dfrac{14}{450} \approx 0{,}03$. Un tel écart est donc très peu probable avec un tirage équitable. Le soupçon est sérieux, mais ce n'est pas une preuve : un évènement rare peut se produire.`,
    },
    {
      titre: "Une famille de courbes", points: 5,
      notions: ["Primitives, équations différentielles", "Limites des fonctions", "Compléments sur la dérivation", "Continuité des fonctions", "Calcul intégral"],
      enonce: T`On considère l'équation différentielle $(E)$ : $y' = -y + 2x\,\mathrm{e}^{-x}$, où $y$ est une fonction dérivable sur $\mathbb{R}$.

### Partie A

**1.** Vérifier que la fonction $g$ définie sur $\mathbb{R}$ par $g(x) = x^2\,\mathrm{e}^{-x}$ est une solution de $(E)$.

**2.** Résoudre l'équation $y' = -y$. En déduire que les solutions de $(E)$ sont les fonctions $f_k$ définies par $f_k(x) = (x^2 + k)\,\mathrm{e}^{-x}$, où $k$ est un réel.

### Partie B

On étudie dans cette partie la solution $f$ obtenue pour $k = -3$ : $f(x) = (x^2 - 3)\,\mathrm{e}^{-x}$.
${repere({ x: [-2, 8], y: [-6, 3], ux: 40, uy: 26, courbes: [{ f: (x) => (x * x - 3) * Math.exp(-x), couleur: COULEURS.bleu, nom: "", en: 3 }], alt: "Courbe représentative de la fonction f" })}
**1.** Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.

**2.** Montrer que $f'(x) = (-x^2 + 2x + 3)\,\mathrm{e}^{-x}$, puis dresser le tableau de variations de $f$.

**3.** Combien l'équation $f(x) = -1$ a-t-elle de solutions ? Justifier.

**4. a.** Montrer que la fonction $F$ définie par $F(x) = -(x^2 + 2x - 1)\,\mathrm{e}^{-x}$ est une primitive de $f$.

**b.** Pour tout réel $t \geqslant \sqrt{3}$, on note $J(t)$ l'aire du domaine compris entre la courbe de $f$, l'axe des abscisses et les droites d'équations $x = \sqrt{3}$ et $x = t$. Déterminer la limite de $J(t)$ quand $t$ tend vers $+\infty$.

### Partie C

**1.** Selon les valeurs du réel $k$, déterminer le nombre de points de la courbe de $f_k$ où la tangente est horizontale.

**2.** Montrer que tous ces points, pour toutes les valeurs de $k$, sont sur une même courbe dont on donnera une équation.`,
      corrige: T`### Partie A

**1.** (0,5 point) $g'(x) = 2x\,\mathrm{e}^{-x} - x^2\,\mathrm{e}^{-x} = -g(x) + 2x\,\mathrm{e}^{-x}$ : $g$ est solution de $(E)$.

**2.** (0,75 point) Les solutions de $y' = -y$ sont les fonctions $x \mapsto k\,\mathrm{e}^{-x}$, où $k$ est un réel. Une fonction $f$ est solution de $(E)$ si, et seulement si, $f - g$ est solution de $y' = -y$. Donc $f(x) = x^2\,\mathrm{e}^{-x} + k\,\mathrm{e}^{-x} = (x^2 + k)\,\mathrm{e}^{-x}$.

### Partie B

**1.** (0,5 point) En $-\infty$ : $x^2 - 3 \to +\infty$ et $\mathrm{e}^{-x} \to +\infty$, donc $f(x) \to +\infty$. En $+\infty$ : $f(x) = \dfrac{x^2}{\mathrm{e}^x} - \dfrac{3}{\mathrm{e}^x}$ et, par croissances comparées, $f(x) \to 0$.

**2.** (0,75 point) $f'(x) = 2x\,\mathrm{e}^{-x} - (x^2 - 3)\,\mathrm{e}^{-x} = (-x^2 + 2x + 3)\,\mathrm{e}^{-x}$. Le trinôme a pour racines $-1$ et $3$ ; il est positif entre ses racines. Donc $f$ décroît sur $]-\infty\,;-1]$, croît sur $[-1\,;3]$ et décroît sur $[3\,;+\infty[$. Le minimum local est $f(-1) = -2\mathrm{e}$ et le maximum local est $f(3) = 6\,\mathrm{e}^{-3}$.

**3.** (0,5 point) Sur $]-\infty\,;-1]$, $f$ est continue et strictement décroissante de $+\infty$ à $-2\mathrm{e} < -1$ : une solution. Sur $[-1\,;3]$, $f$ est continue et strictement croissante de $-2\mathrm{e}$ à $6\,\mathrm{e}^{-3} > -1$ : une solution. Sur $[3\,;+\infty[$, $f$ décroît vers $0$, donc $f(x) > 0$ : aucune solution. L'équation a exactement deux solutions.

**4. a.** (0,25 point) $F'(x) = -(2x + 2)\,\mathrm{e}^{-x} + (x^2 + 2x - 1)\,\mathrm{e}^{-x} = (x^2 - 3)\,\mathrm{e}^{-x} = f(x)$.

**b.** (0,75 point) Pour $x \geqslant \sqrt{3}$, $f(x) \geqslant 0$. Donc $J(t) = F(t) - F(\sqrt{3}) = -(t^2 + 2t - 1)\,\mathrm{e}^{-t} + (2 + 2\sqrt{3})\,\mathrm{e}^{-\sqrt{3}}$. Par croissances comparées, le premier terme tend vers $0$. La limite est $(2 + 2\sqrt{3})\,\mathrm{e}^{-\sqrt{3}}$.

### Partie C

**1.** (0,5 point) $f_k'(x) = (-x^2 + 2x - k)\,\mathrm{e}^{-x}$. La tangente est horizontale quand $x^2 - 2x + k = 0$, de discriminant $4 - 4k$. Il y a deux points si $k < 1$, un seul si $k = 1$ et aucun si $k > 1$.

**2.** (0,5 point) En un tel point, $k = 2x - x^2$. Son ordonnée est donc $y = (x^2 + 2x - x^2)\,\mathrm{e}^{-x} = 2x\,\mathrm{e}^{-x}$. Tous ces points sont sur la courbe d'équation $y = 2x\,\mathrm{e}^{-x}$.

On peut aussi lire ce résultat dans $(E)$ : si $y' = 0$, alors $y = 2x\,\mathrm{e}^{-x}$.`,
    },
  ],
};
