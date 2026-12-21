# Cours

## 1. Croissance, décroissance, monotonie

Soit $f$ une fonction définie sur un intervalle $I$.

**Définitions.**

- $f$ est **croissante** sur $I$ si, pour tous réels $a$ et $b$ de $I$ : si $a < b$, alors $f(a) \leq f(b)$.
- $f$ est **décroissante** sur $I$ si, pour tous réels $a$ et $b$ de $I$ : si $a < b$, alors $f(a) \geq f(b)$.
- $f$ est **strictement croissante** (resp. **strictement décroissante**) si $a < b$ entraîne $f(a) < f(b)$ (resp. $f(a) > f(b)$).
- $f$ est **monotone** sur $I$ si elle est croissante sur $I$ ou décroissante sur $I$.

Une fonction croissante **conserve l'ordre** ; une fonction décroissante **inverse l'ordre**. Graphiquement, une courbe « monte » de gauche à droite sur un intervalle où la fonction est croissante, et « descend » où elle est décroissante.

**Attention aux quantificateurs.** « Pour tous $a$ et $b$ » est essentiel : vérifier $f(1) < f(2)$ ne prouve pas que $f$ est croissante sur $[1\,;2]$. En revanche, un seul contre-exemple suffit pour montrer qu'une fonction n'est pas croissante.

> **Exemple.** $f(x) = x^2$ n'est pas croissante sur $[-2\,;1]$ : $-2 < 0$ mais $f(-2) = 4 > f(0) = 0$.

## 2. Tableau de variations

Un **tableau de variations** résume le sens de variation d'une fonction : la première ligne contient les bornes des intervalles de monotonie, la seconde des flèches ($\nearrow$ croissante, $\searrow$ décroissante) avec les images aux bornes.

> **Exemple.** $f$ définie sur $[-4\,;5]$, croissante sur $[-4\,;1]$ et décroissante sur $[1\,;5]$, avec $f(-4) = -2$, $f(1) = 3$, $f(5) = 0$ :

| $x$ | $-4$ | | $1$ | | $5$ |
|---|---|---|---|---|---|
| $f(x)$ | $-2$ | $\nearrow$ | $3$ | $\searrow$ | $0$ |

**Relier courbe et tableau.** On lit sur la courbe les abscisses des points où elle change de sens (« sommets » et « creux ») et les ordonnées correspondantes. Inversement, un tableau de variations permet de tracer l'allure de la courbe, mais pas son tracé exact.

## 3. Maximum, minimum

**Définitions.** Soit $f$ définie sur un intervalle $I$ et $a \in I$.

- $f$ admet un **maximum** sur $I$ en $a$ si pour tout $x \in I$, $f(x) \leq f(a)$. Le maximum est $M = f(a)$.
- $f$ admet un **minimum** sur $I$ en $a$ si pour tout $x \in I$, $f(x) \geq f(a)$. Le minimum est $m = f(a)$.
- Un maximum ou un minimum est un **extremum**.

Graphiquement, le maximum est l'ordonnée du point le plus haut de la courbe, le minimum celle du point le plus bas. Dans un tableau de variations, on compare les valeurs aux bornes et aux changements de sens.

> **Exemple.** Avec le tableau ci-dessus, le maximum de $f$ sur $[-4\,;5]$ est $3$, atteint en $1$ ; le minimum est $-2$ (car $-2 < 0$), atteint en $-4$.

> **Exemple.** $g(x) = (x - 2)^2 + 1$. Comme $(x - 2)^2 \geq 0$, $g(x) \geq 1 = g(2)$ pour tout $x$ : $g$ admet un minimum égal à $1$, atteint en $2$.

## 4. Fonctions affines : coefficient directeur et variations

Soit $f(x) = mx + p$.

**Propriété (taux d'accroissement).** Pour tous réels $a \neq b$ :
$$\frac{f(b) - f(a)}{b - a} = \frac{mb + p - ma - p}{b - a} = m.$$
Le coefficient directeur $m$ est le **taux d'accroissement** de $f$ : quand $x$ augmente de $1$, $f(x)$ augmente de $m$.

**Théorème.**

- Si $m > 0$, $f$ est strictement croissante sur $\mathbb{R}$ ;
- si $m < 0$, $f$ est strictement décroissante sur $\mathbb{R}$ ;
- si $m = 0$, $f$ est constante.

*Démonstration.* Si $a < b$, $f(b) - f(a) = m(b - a)$ avec $b - a > 0$ : c'est du signe de $m$.

**Signe.** Si $m \neq 0$, $f(x)$ s'annule en $x_0 = -\dfrac{p}{m}$ ; elle est du signe de $m$ à droite de $x_0$. La droite représentative monte si $m > 0$, descend si $m < 0$, et coupe l'axe des abscisses en $x_0$.

> **Exemple.** $f(x) = -3x + 6$ : $m = -3 < 0$, $f$ est décroissante ; elle s'annule en $2$, est positive sur $]-\infty\,;2]$ et négative sur $[2\,;+\infty[$.

## 5. Variations des fonctions de référence

| Fonction | Variations |
|---|---|
| carré | décroissante sur $]-\infty\,;0]$, croissante sur $[0\,;+\infty[$, minimum $0$ en $0$ |
| inverse | décroissante sur $]-\infty\,;0[$ et sur $]0\,;+\infty[$ |
| racine carrée | croissante sur $[0\,;+\infty[$, minimum $0$ en $0$ |
| cube | croissante sur $\mathbb{R}$ |

*Démonstration (carré).* Soient $a < b$. On a $b^2 - a^2 = (b - a)(b + a)$ avec $b - a > 0$.

- Si $0 \leq a < b$, alors $a + b > 0$, donc $b^2 - a^2 > 0$ : $a^2 < b^2$. La fonction carré est strictement croissante sur $[0\,;+\infty[$.
- Si $a < b \leq 0$, alors $a + b < 0$, donc $b^2 - a^2 < 0$ : $a^2 > b^2$. Elle est strictement décroissante sur $]-\infty\,;0]$.

*Démonstration (inverse).* Soient $a < b$ deux réels non nuls de même signe. On a
$$\frac{1}{b} - \frac{1}{a} = \frac{a - b}{ab}.$$
Le numérateur $a - b$ est strictement négatif ; le produit $ab$ est strictement positif car $a$ et $b$ ont le même signe. Donc $\dfrac{1}{b} - \dfrac{1}{a} < 0$, soit $\dfrac{1}{a} > \dfrac{1}{b}$. La fonction inverse est strictement décroissante sur $]0\,;+\infty[$ et sur $]-\infty\,;0[$.

*Démonstration (racine carrée).* Soient $0 \leq a < b$. Alors $\sqrt{a} + \sqrt{b} > 0$ (car $\sqrt{b} > 0$) et
$$\sqrt{b} - \sqrt{a} = \frac{\left(\sqrt{b} - \sqrt{a}\right)\left(\sqrt{b} + \sqrt{a}\right)}{\sqrt{b} + \sqrt{a}} = \frac{b - a}{\sqrt{b} + \sqrt{a}} > 0.$$
Donc $\sqrt{a} < \sqrt{b}$ : la fonction racine carrée est strictement croissante sur $[0\,;+\infty[$.

**Cube.** On admet (ou on démontre, voir l'exercice 13) que la fonction cube est strictement croissante sur $\mathbb{R}$.

## 6. Carré et racine carrée sur [0 ; +∞[

Pour $x \geq 0$ et $y \geq 0$ : $y = \sqrt{x} \iff x = y^2$. Ainsi le point $(a\,;b)$ est sur la courbe de la racine carrée si et seulement si le point $(b\,;a)$ est sur la parabole $y = x^2$ restreinte à $[0\,;+\infty[$.

Dans un repère orthonormé, les courbes de $x \mapsto x^2$ et $x \mapsto \sqrt{x}$ sur $[0\,;+\infty[$ sont donc **symétriques par rapport à la droite $y = x$**.

> **Exemple.** $(4\,;2)$ est sur la courbe de la racine carrée et $(2\,;4)$ sur la parabole.

## 7. Algorithme : approximation d'un extremum

On suppose que $f$ est croissante puis décroissante sur $[a\,;b]$ (d'après son tableau de variations) : elle admet un maximum.

**Balayage.** On calcule $f$ de proche en proche avec un pas $h$ et on garde la plus grande valeur.

```python
def f(x):
    return -x**2 + 3*x

def max_balayage(f, a, b, h):
    x_max, y_max = a, f(a)
    x = a
    while x <= b:
        if f(x) > y_max:
            x_max, y_max = x, f(x)
        x = x + h
    return x_max, y_max

print(max_balayage(f, 0, 3, 0.1))   # environ (1.5, 2.25)
```

**Dichotomie.** On coupe l'intervalle en deux : si $f$ croît encore juste après le milieu $m$, le maximum est à droite de $m$, sinon à gauche (à $h$ près).

```python
def max_dichotomie(f, a, b, precision):
    h = precision / 10
    while b - a > precision:
        m = (a + b) / 2
        if f(m) < f(m + h):
            a = m          # f croît encore : le maximum est à droite
        else:
            b = m + h      # f décroît : le maximum est avant m + h
    return (a + b) / 2

print(max_dichotomie(f, 0, 3, 0.001))   # environ 1.5
```

## 8. Algorithme : longueur d'une portion de courbe

On approche la courbe de $f$ sur $[a\,;b]$ par une ligne brisée de $n$ segments joignant les points d'abscisses $a$, $a + h$, …, $b$ avec $h = \dfrac{b - a}{n}$. La longueur d'un segment entre $(x\,;f(x))$ et $(x + h\,;f(x + h))$ est $\sqrt{h^2 + \left(f(x + h) - f(x)\right)^2}$.

```python
from math import sqrt

def longueur(f, a, b, n):
    h = (b - a) / n
    L = 0
    for k in range(n):
        x = a + k * h
        L = L + sqrt(h**2 + (f(x + h) - f(x))**2)
    return L

print(longueur(lambda x: x**2, 0, 1, 1000))   # environ 1.4789
```

Plus $n$ est grand, plus la ligne brisée épouse la courbe, et plus l'approximation (toujours par défaut) est précise.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Lire un tableau de variations

On reprend la fonction $f$ du cours, définie sur $[-4\,;5]$ :

| $x$ | $-4$ | | $1$ | | $5$ |
|---|---|---|---|---|---|
| $f(x)$ | $-2$ | $\nearrow$ | $3$ | $\searrow$ | $0$ |

1. Donner le maximum et le minimum de $f$ sur $[-4\,;5]$.
2. Comparer $f(-3)$ et $f(0)$, puis $f(2)$ et $f(4)$.
3. Peut-on comparer $f(0)$ et $f(2)$ ?

<details><summary>Corrigé</summary>

1. Maximum $3$, atteint en $1$. Minimum : on compare $f(-4) = -2$ et $f(5) = 0$ ; c'est $-2$, atteint en $-4$.
2. $-3 < 0$ dans $[-4\,;1]$ où $f$ est croissante : $f(-3) \leq f(0)$. $2 < 4$ dans $[1\,;5]$ où $f$ est décroissante : $f(2) \geq f(4)$.
3. Non : $0$ et $2$ ne sont pas dans un même intervalle de monotonie ; on sait seulement que $f(0) \leq 3$ et $f(2) \leq 3$.

</details>

### Exercice 2 · ★☆☆☆☆ — Variations de fonctions affines

Donner le sens de variation de chaque fonction et dresser son tableau de signes.

- a) $f(x) = -3x + 6$
- b) $g(x) = 0{,}5x - 4$
- c) $h(x) = 7$

<details><summary>Corrigé</summary>

a) $m = -3 < 0$ : $f$ est décroissante. $f(x) = 0 \iff x = 2$ ; $f(x) > 0$ pour $x < 2$ et $f(x) < 0$ pour $x > 2$.

b) $m = 0{,}5 > 0$ : $g$ est croissante. $g(x) = 0 \iff x = 8$ ; $g(x) < 0$ pour $x < 8$ et $g(x) > 0$ pour $x > 8$.

c) $m = 0$ : $h$ est constante, et $h(x) = 7 > 0$ pour tout $x$.

</details>

### Exercice 3 · ★★☆☆☆ — Taux d'accroissement

Une fonction affine $f$ vérifie $f(-1) = 4$ et $f(3) = -4$.

1. Calculer son taux d'accroissement et en déduire son sens de variation.
2. Déterminer $f(x)$, puis son signe.
3. De combien varie $f(x)$ quand $x$ augmente de $5$ ?

<details><summary>Corrigé</summary>

1. $m = \dfrac{-4 - 4}{3 - (-1)} = \dfrac{-8}{4} = -2 < 0$ : $f$ est décroissante.
2. $f(-1) = 2 + p = 4$, donc $p = 2$ : $f(x) = -2x + 2$. Elle s'annule en $1$, est positive sur $]-\infty\,;1]$, négative sur $[1\,;+\infty[$.
3. $f(x + 5) - f(x) = 5m = -10$ : $f(x)$ diminue de $10$.

</details>

### Exercice 4 · ★★☆☆☆ — Extremums des fonctions de référence

Dresser le tableau de variations, puis donner le maximum et le minimum :

- a) de $x \mapsto x^2$ sur $[-3\,;2]$ ;
- b) de $x \mapsto \dfrac{1}{x}$ sur $\left[\dfrac{1}{2}\,;4\right]$ ;
- c) de $x \mapsto \sqrt{x}$ sur $[4\,;9]$ ;
- d) de $x \mapsto x^3$ sur $[-2\,;1]$.

<details><summary>Corrigé</summary>

a)

| $x$ | $-3$ | | $0$ | | $2$ |
|---|---|---|---|---|---|
| $x^2$ | $9$ | $\searrow$ | $0$ | $\nearrow$ | $4$ |

Maximum $9$ (en $-3$, car $9 > 4$), minimum $0$ (en $0$).

b) Décroissante : de $2$ (en $\frac{1}{2}$) à $\frac{1}{4}$ (en $4$). Maximum $2$, minimum $0{,}25$.

c) Croissante : de $2$ (en $4$) à $3$ (en $9$). Minimum $2$, maximum $3$.

d) Croissante : de $-8$ (en $-2$) à $1$ (en $1$). Minimum $-8$, maximum $1$.

</details>

### Exercice 5 · ★★☆☆☆ — Ranger des nombres

Sans calculatrice, ranger dans l'ordre croissant en justifiant :

- a) $\sqrt{2{,}5}$, $\sqrt{2{,}05}$, $\sqrt{2{,}55}$ ;
- b) $\dfrac{1}{0{,}3}$, $\dfrac{1}{0{,}03}$, $\dfrac{1}{3}$ ;
- c) $(-0{,}4)^2$, $(-0{,}04)^2$, $(-4)^2$.

<details><summary>Corrigé</summary>

a) $2{,}05 < 2{,}5 < 2{,}55$ et la racine carrée est croissante : $\sqrt{2{,}05} < \sqrt{2{,}5} < \sqrt{2{,}55}$.

b) $0{,}03 < 0{,}3 < 3$ dans $]0\,;+\infty[$ où l'inverse est décroissante : $\dfrac{1}{3} < \dfrac{1}{0{,}3} < \dfrac{1}{0{,}03}$.

c) $-4 < -0{,}4 < -0{,}04 \leq 0$ et le carré est décroissant sur $]-\infty\,;0]$ : $(-0{,}04)^2 < (-0{,}4)^2 < (-4)^2$.

</details>

### Exercice 6 · ★★★☆☆ — Minimum à l'aide d'une forme canonique

Soit $g(x) = x^2 - 4x + 5$ sur $\mathbb{R}$.

1. Vérifier que $g(x) = (x - 2)^2 + 1$.
2. En déduire que $g$ admet un minimum, que l'on précisera.
3. Démontrer que $g$ est croissante sur $[2\,;+\infty[$ en étudiant le signe de $g(b) - g(a)$ pour $2 \leq a < b$.

<details><summary>Corrigé</summary>

1. $(x - 2)^2 + 1 = x^2 - 4x + 4 + 1 = x^2 - 4x + 5$.
2. $(x - 2)^2 \geq 0$, donc $g(x) \geq 1 = g(2)$ : minimum $1$, atteint en $2$.
3. $g(b) - g(a) = (b - 2)^2 - (a - 2)^2 = (b - a)(a + b - 4)$. Or $b - a > 0$ et $a + b > 4$ (car $a \geq 2$ et $b > 2$), donc $g(b) - g(a) > 0$ : $g$ est (strictement) croissante sur $[2\,;+\infty[$.

</details>

### Exercice 7 · ★★★☆☆ — Démontrer un sens de variation

Soit $f(x) = 4 - x^2$.

1. Démontrer que $f$ est décroissante sur $[0\,;+\infty[$.
2. Sans calcul, en déduire ses variations sur $]-\infty\,;0]$ (on pourra remarquer que $f$ est paire).
3. Donner son maximum sur $\mathbb{R}$.

<details><summary>Corrigé</summary>

1. Pour $0 \leq a < b$ : $f(b) - f(a) = a^2 - b^2 = (a - b)(a + b)$ avec $a - b < 0$ et $a + b > 0$, donc $f(b) - f(a) < 0$ : $f$ est décroissante sur $[0\,;+\infty[$.
2. $f(-x) = 4 - x^2 = f(x)$ : la courbe est symétrique par rapport à l'axe des ordonnées, donc $f$ est croissante sur $]-\infty\,;0]$.
3. $f(x) = 4 - x^2 \leq 4 = f(0)$ : maximum $4$, atteint en $0$.

</details>

### Exercice 8 · ★★★☆☆ — Du tableau à la courbe

Une fonction $h$ définie sur $[-2\,;6]$ est décroissante sur $[-2\,;1]$, croissante sur $[1\,;4]$ et décroissante sur $[4\,;6]$, avec $h(-2) = 3$, $h(1) = -1$, $h(4) = 5$ et $h(6) = 2$.

1. Dresser son tableau de variations.
2. Déterminer ses extremums sur $[-2\,;6]$, puis sur $[-2\,;1]$.
3. Combien l'équation $h(x) = 0$ a-t-elle de solutions (si la courbe est tracée sans lever le crayon) ?

<details><summary>Corrigé</summary>

1.

| $x$ | $-2$ | | $1$ | | $4$ | | $6$ |
|---|---|---|---|---|---|---|---|
| $h(x)$ | $3$ | $\searrow$ | $-1$ | $\nearrow$ | $5$ | $\searrow$ | $2$ |

2. Sur $[-2\,;6]$ : maximum $5$ (en $4$), minimum $-1$ (en $1$). Sur $[-2\,;1]$ : maximum $3$ (en $-2$), minimum $-1$ (en $1$).
3. Sur $[-2\,;1]$, $h$ descend de $3$ à $-1$ : elle passe une fois par $0$. Sur $[1\,;4]$, elle monte de $-1$ à $5$ : une fois. Sur $[4\,;6]$, elle reste entre $2$ et $5$ : jamais. Deux solutions.

</details>

### Exercice 9 · ★★★★☆ — Fonction inverse d'un carré

Soit $f(x) = \dfrac{1}{x^2 + 1}$ sur $\mathbb{R}$.

1. Montrer que $f$ admet un maximum égal à $1$.
2. Démontrer que $f$ est décroissante sur $[0\,;+\infty[$ en enchaînant les variations des fonctions de référence.
3. En déduire, par parité, ses variations sur $]-\infty\,;0]$.

<details><summary>Corrigé</summary>

1. $x^2 + 1 \geq 1 > 0$, donc $\dfrac{1}{x^2 + 1} \leq 1 = f(0)$ (inverse décroissante sur $]0\,;+\infty[$) : maximum $1$ en $0$.
2. Si $0 \leq a < b$ : carré croissant sur $[0\,;+\infty[$, donc $a^2 < b^2$, puis $1 \leq a^2 + 1 < b^2 + 1$ ; inverse décroissante sur $]0\,;+\infty[$, donc $\dfrac{1}{a^2 + 1} > \dfrac{1}{b^2 + 1}$, soit $f(a) > f(b)$.
3. $f(-x) = f(x)$ : $f$ est paire, sa courbe est symétrique par rapport à l'axe des ordonnées, donc $f$ est croissante sur $]-\infty\,;0]$.

</details>

### Exercice 10 · ★★★★☆ — Optimiser une aire

Dans un carré $ABCD$ de côté $6$, on place $M$ sur $[AB]$ avec $AM = x$, et on construit le carré de côté $AM$ et le carré de côté $MB$ (dans le grand carré). On note $S(x)$ la somme de leurs aires.

1. Montrer que $S(x) = 2x^2 - 12x + 36$, pour $x \in [0\,;6]$.
2. Vérifier que $S(x) = 2(x - 3)^2 + 18$.
3. Dresser le tableau de variations de $S$ et donner ses extremums.

<details><summary>Corrigé</summary>

1. $S(x) = x^2 + (6 - x)^2 = x^2 + 36 - 12x + x^2 = 2x^2 - 12x + 36$.
2. $2(x - 3)^2 + 18 = 2(x^2 - 6x + 9) + 18 = 2x^2 - 12x + 36$.
3. $S$ est décroissante sur $[0\,;3]$ et croissante sur $[3\,;6]$ (comme $x \mapsto (x - 3)^2$).

| $x$ | $0$ | | $3$ | | $6$ |
|---|---|---|---|---|---|
| $S(x)$ | $36$ | $\searrow$ | $18$ | $\nearrow$ | $36$ |

Minimum $18$ pour $x = 3$ ($M$ milieu de $[AB]$) ; maximum $36$ pour $x = 0$ ou $x = 6$.

</details>

### Exercice 11 · ★★★★☆ — Balayage en Python

On exécute `max_balayage(f, 0, 3, 0.1)` (voir le cours) avec $f(x) = -x^2 + 3x$.

1. Que renvoie, à peu près, cette instruction ?
2. Justifier le résultat en vérifiant que $f(x) = \dfrac{9}{4} - \left(x - \dfrac{3}{2}\right)^2$.
3. Quelle précision sur l'abscisse du maximum ce balayage garantit-il en général ? Que faire pour l'améliorer ?

<details><summary>Corrigé</summary>

1. Environ $(1{,}5\,;2{,}25)$.
2. $\dfrac{9}{4} - \left(x^2 - 3x + \dfrac{9}{4}\right) = -x^2 + 3x$. Donc $f(x) \leq \dfrac{9}{4} = f\left(\dfrac{3}{2}\right)$ : maximum $2{,}25$ en $1{,}5$.
3. L'abscisse est trouvée au pas près, ici $0{,}1$. On diminue le pas (au prix de plus de calculs), ou on utilise la dichotomie, qui divise la longueur de l'intervalle par $2$ à chaque étape.

</details>

### Exercice 12 · ★★★★★ — Longueur d'un arc de parabole

On veut estimer la longueur $L$ de la portion de la parabole $y = x^2$ comprise entre les points $O(0\,;0)$ et $B(1\,;1)$.

1. Avec un seul segment $[OB]$, donner une première valeur approchée.
2. Avec deux segments, via le point $A(0{,}5\,;0{,}25)$, calculer $OA + AB$ (arrondir au millième).
3. Pourquoi ces valeurs sont-elles inférieures à $L$ ?
4. Le programme `longueur` du cours donne environ $1{,}4789$ pour $n = 1000$. Comment évolue l'approximation quand $n$ augmente ?

<details><summary>Corrigé</summary>

1. $OB = \sqrt{1^2 + 1^2} = \sqrt{2} \approx 1{,}414$.
2. $OA = \sqrt{0{,}5^2 + 0{,}25^2} = \sqrt{0{,}3125} \approx 0{,}559$ ; $AB = \sqrt{0{,}5^2 + 0{,}75^2} = \sqrt{0{,}8125} \approx 0{,}901$. Total $\approx 1{,}460$.
3. Le plus court chemin entre deux points est le segment : chaque segment est plus court que l'arc de courbe qu'il remplace. La ligne brisée est donc plus courte que la courbe.
4. Elle augmente et se rapproche de $L$ : $1{,}414$ ($n = 1$), $1{,}460$ ($n = 2$), …, $1{,}4789$ ($n = 1000$).

</details>

### Exercice 13 · ★★★★★ — Variations de la fonction cube

1. Développer $(a - b)(a^2 + ab + b^2)$.
2. Vérifier que $a^2 + ab + b^2 = \left(a + \dfrac{b}{2}\right)^2 + \dfrac{3}{4}b^2$.
3. En déduire que si $a < b$, alors $a^3 < b^3$ : la fonction cube est strictement croissante sur $\mathbb{R}$.
4. Application : résoudre $x^3 < -27$ et encadrer $x^3$ si $-1{,}5 \leq x \leq 0{,}5$.

<details><summary>Corrigé</summary>

1. $(a - b)(a^2 + ab + b^2) = a^3 + a^2b + ab^2 - a^2b - ab^2 - b^3 = a^3 - b^3$.
2. $\left(a + \dfrac{b}{2}\right)^2 + \dfrac{3}{4}b^2 = a^2 + ab + \dfrac{b^2}{4} + \dfrac{3b^2}{4} = a^2 + ab + b^2$.
3. Si $a < b$, alors $b \neq a$, donc $a$ et $b$ ne sont pas tous deux nuls. D'après 2, $a^2 + ab + b^2 \geq 0$, et il ne peut être nul que si $b = 0$ et $a + \frac{b}{2} = 0$, c'est-à-dire $a = b = 0$ : exclu. Donc $a^2 + ab + b^2 > 0$, et $a^3 - b^3 = (a - b)(a^2 + ab + b^2) < 0$ car $a - b < 0$. D'où $a^3 < b^3$.
4. $x^3 < -27 = (-3)^3 \iff x < -3$ : $S = ]-\infty\,;-3[$. Si $-1{,}5 \leq x \leq 0{,}5$ : $-3{,}375 \leq x^3 \leq 0{,}125$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Sens de variation de $f(x) = 5 - 2x$ ? <details><summary>Réponse</summary>Décroissante sur $\mathbb{R}$</details>
2. Coefficient directeur de la droite passant par $(1\,;2)$ et $(3\,;8)$ ? <details><summary>Réponse</summary>$\dfrac{8 - 2}{3 - 1} = 3$</details>
3. Variations de $x \mapsto x^2$ sur $]-\infty\,;0]$ ? <details><summary>Réponse</summary>Décroissante</details>
4. Variations de $x \mapsto \dfrac{1}{x}$ sur $]0\,;+\infty[$ ? <details><summary>Réponse</summary>Décroissante</details>
5. Maximum de $x \mapsto x^2$ sur $[-1\,;3]$ ? <details><summary>Réponse</summary>$9$, atteint en $3$</details>
6. Minimum de $x \mapsto \sqrt{x}$ sur $[4\,;16]$ ? <details><summary>Réponse</summary>$2$, atteint en $4$</details>
7. $f$ croissante sur $[0\,;5]$ : comparer $f(1)$ et $f(4)$ ? <details><summary>Réponse</summary>$f(1) \leq f(4)$</details>
8. $f$ décroissante sur $I$, $a < b$ dans $I$ : comparer $f(a)$ et $f(b)$ ? <details><summary>Réponse</summary>$f(a) \geq f(b)$</details>
9. Minimum de $(x - 3)^2 + 2$ ? <details><summary>Réponse</summary>$2$, atteint en $3$</details>
10. Maximum de $4 - x^2$ ? <details><summary>Réponse</summary>$4$, atteint en $0$</details>
11. $f$ affine, $f(2) = 5$ et $f(4) = 11$ : coefficient directeur ? <details><summary>Réponse</summary>$3$</details>
12. Sens de variation de la fonction cube ? <details><summary>Réponse</summary>Croissante sur $\mathbb{R}$</details>
13. Minimum de $x \mapsto \dfrac{1}{x}$ sur $[-2\,;-1]$ ? <details><summary>Réponse</summary>$-1$, atteint en $-1$</details>
14. Tableau : $f$ croît de $-1$ à $4$ puis décroît jusqu'à $2$. Maximum ? <details><summary>Réponse</summary>$4$</details>
15. Une fonction affine de coefficient directeur $-0{,}5$ : quand $x$ augmente de $4$, $f(x)$… ? <details><summary>Réponse</summary>diminue de $2$</details>

# Fiches méthodes

## Dresser un tableau de variations à partir d'une courbe

1. Repérer l'ensemble de définition (bornes de gauche et de droite).
2. Repérer les abscisses où la courbe change de sens (sommets, creux).
3. Placer ces abscisses dans la première ligne, et des flèches $\nearrow$ ou $\searrow$ entre elles.
4. Écrire au bout des flèches les ordonnées correspondantes (images).

> **Exemple.** Une courbe qui descend de $(-1\,;4)$ à $(2\,;-3)$ puis monte jusqu'à $(5\,;0)$ donne : $-1$, $\searrow$, $2$, $\nearrow$, $5$ avec les images $4$, $-3$, $0$.

## Déterminer un extremum sur un intervalle

1. Dresser (ou lire) le tableau de variations sur l'intervalle demandé.
2. Candidats au maximum : les valeurs au bout des flèches montantes et aux bornes ; idem pour le minimum.
3. Comparer ces valeurs et retenir la plus grande (maximum) ou la plus petite (minimum).
4. Préciser **en quelle valeur de $x$** l'extremum est atteint.

> **Exemple.** $x \mapsto x^2$ sur $[-1\,;3]$ : candidats $1$, $0$, $9$ ; maximum $9$ en $3$, minimum $0$ en $0$.

## Démontrer le sens de variation d'une fonction

1. Prendre deux réels quelconques $a < b$ de l'intervalle.
2. Calculer $f(b) - f(a)$ et le factoriser (souvent par $b - a$).
3. Étudier le signe de chaque facteur sur l'intervalle.
4. Conclure : $f(b) - f(a) > 0$ donne $f$ croissante, $f(b) - f(a) < 0$ donne $f$ décroissante.

> **Exemple.** $f(x) = 3x^2$ sur $[0\,;+\infty[$ : $f(b) - f(a) = 3(b - a)(b + a) > 0$, $f$ est croissante.

## Étudier une fonction affine

1. Lire ou calculer le coefficient directeur $m = \dfrac{f(b) - f(a)}{b - a}$.
2. Sens de variation : croissante si $m > 0$, décroissante si $m < 0$, constante si $m = 0$.
3. Signe : $f(x)$ s'annule en $-\dfrac{p}{m}$ et a le signe de $m$ à droite de cette valeur.
4. Tracer la droite avec deux points (dont $(0\,;p)$) et contrôler la cohérence.

> **Exemple.** $f(x) = 2x - 5$ : croissante, nulle en $2{,}5$, négative avant, positive après.
