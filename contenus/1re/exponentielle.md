# Cours

## 1. Définition

**Théorème (admis).** Il existe une **unique** fonction $f$ dérivable sur $\mathbb{R}$ telle que
$$f' = f \qquad \text{et} \qquad f(0) = 1.$$
Cette fonction est appelée **fonction exponentielle** et notée $\exp$.

Ainsi : $\exp(0) = 1$ et, pour tout réel $x$, $\exp'(x) = \exp(x)$.

## 2. Propriétés algébriques

**Propriété.** Pour tout réel $x$ : $\exp(x) \times \exp(-x) = 1$. En particulier, $\exp(x) \neq 0$ et $\exp(-x) = \dfrac{1}{\exp(x)}$.

*Démonstration.* Soit $g(x) = \exp(x)\exp(-x)$. La dérivée de $x \mapsto \exp(-x)$ est $-\exp(-x)$ (forme $g(ax + b)$ avec $a = -1$). Donc $g'(x) = \exp(x)\exp(-x) + \exp(x) \times (-\exp(-x)) = 0$ : $g$ est constante, égale à $g(0) = 1 \times 1 = 1$.

**Relation fonctionnelle.** Pour tous réels $x$ et $y$ : $\exp(x + y) = \exp(x) \times \exp(y)$.

*Démonstration.* On fixe $y$ et on pose $h(x) = \exp(x + y)\exp(-x)$. Alors $h'(x) = \exp(x + y)\exp(-x) - \exp(x + y)\exp(-x) = 0$, donc $h$ est constante, égale à $h(0) = \exp(y)$. En multipliant par $\exp(x)$ : $\exp(x + y) = \exp(x)\exp(y)$.

**Le nombre e.** On note $\mathrm{e} = \exp(1) \approx 2{,}718$. Comme $\exp(n) = \exp(1)^n = \mathrm{e}^n$ pour tout entier $n$, on **note** $\exp(x) = \mathrm{e}^x$ pour tout réel $x$. Les règles sont alors celles des puissances :

$$\mathrm{e}^0 = 1 \qquad \mathrm{e}^{x + y} = \mathrm{e}^x\mathrm{e}^y \qquad \mathrm{e}^{-x} = \frac{1}{\mathrm{e}^x} \qquad \mathrm{e}^{x - y} = \frac{\mathrm{e}^x}{\mathrm{e}^y} \qquad (\mathrm{e}^x)^n = \mathrm{e}^{nx} \;(n \in \mathbb{Z})$$

> **Exemple.** $\dfrac{\mathrm{e}^5 \times \mathrm{e}^{-2} }{\mathrm{e}^{4} } = \mathrm{e}^{5 - 2 - 4} = \mathrm{e}^{-1}$ et $(\mathrm{e}^{x})^2 \times \mathrm{e}^{1 - x} = \mathrm{e}^{2x + 1 - x} = \mathrm{e}^{x + 1}$.

## 3. Signe, variations, courbe

**Propriété.** Pour tout réel $x$, $\mathrm{e}^x > 0$.

*Démonstration.* $\mathrm{e}^x = \left(\mathrm{e}^{x/2}\right)^2 \geq 0$, et $\mathrm{e}^x \neq 0$ d'après le paragraphe 2.

**Propriété.** La fonction exponentielle est **strictement croissante** sur $\mathbb{R}$, car sa dérivée $\exp' = \exp$ est strictement positive.

**Conséquences.** Pour tous réels $a$ et $b$ :
$$\mathrm{e}^a = \mathrm{e}^b \iff a = b \qquad\qquad \mathrm{e}^a < \mathrm{e}^b \iff a < b.$$

**Courbe.** Elle passe par $(0\,;1)$ et $(1\,;\mathrm{e})$, reste au-dessus de l'axe des abscisses, se rapproche de cet axe vers la gauche et « monte » très vite vers la droite. Sa tangente en $0$ a pour équation $y = \mathrm{e}^0 + \mathrm{e}^0(x - 0)$, soit $y = x + 1$.

> **Exemple.** $\mathrm{e}^{2x - 1} = \mathrm{e}^{3} \iff 2x - 1 = 3 \iff x = 2$. Et $\mathrm{e}^{-x} > 1 = \mathrm{e}^0 \iff -x > 0 \iff x < 0$.

## 4. Les fonctions $t \mapsto \mathrm{e}^{kt}$

**Dérivée.** D'après la règle de dérivation de $x \mapsto g(ax + b)$ :
$$\left(\mathrm{e}^{ax + b}\right)' = a\,\mathrm{e}^{ax + b}.$$

Pour $k > 0$ :
- $t \mapsto \mathrm{e}^{kt}$ a pour dérivée $k\,\mathrm{e}^{kt} > 0$ : elle est **strictement croissante** (croissance exponentielle) ;
- $t \mapsto \mathrm{e}^{-kt}$ a pour dérivée $-k\,\mathrm{e}^{-kt} < 0$ : elle est **strictement décroissante** (décroissance exponentielle).

Toutes ces courbes passent par $(0\,;1)$. Plus $k$ est grand, plus la croissance (ou la décroissance) est rapide.

> **Exemple.** $f(x) = x\,\mathrm{e}^{x}$ : $f'(x) = \mathrm{e}^x + x\,\mathrm{e}^x = (x + 1)\mathrm{e}^x$, du signe de $x + 1$. $f$ admet un minimum en $-1$ : $f(-1) = -\mathrm{e}^{-1}$.

## 5. Lien avec les suites géométriques

**Propriété.** Pour tout réel $a$, la suite $(\mathrm{e}^{na})$ est **géométrique** de raison $\mathrm{e}^{a}$, car $\mathrm{e}^{(n + 1)a} = \mathrm{e}^{na} \times \mathrm{e}^{a}$.

Une évolution exponentielle $f(t) = C\,\mathrm{e}^{kt}$ observée à intervalles réguliers ($t = 0, 1, 2, \dots$) donne donc une suite géométrique : c'est la version **continue** d'une évolution à taux constant.

> **Exemple.** Un noyau radioactif : le nombre de noyaux restants est $N(t) = N_0\,\mathrm{e}^{-0{,}2t}$ ($t$ en années). Chaque année, $N$ est multiplié par $\mathrm{e}^{-0{,}2} \approx 0{,}819$, soit une baisse d'environ $18{,}1\,\%$ par an.

## 6. Algorithmes

**Méthode d'Euler.** Comme $f' = f$, pour $h$ petit : $f(x + h) \approx f(x) + h f'(x) = (1 + h)f(x)$. En partant de $f(0) = 1$ et en avançant par pas de $h$, on construit point par point une approximation de la courbe.

```python
def euler(x_fin, n):
    h = x_fin / n
    x, y = 0, 1
    for k in range(n):
        y = (1 + h) * y
        x = x + h
    return y

print(euler(1, 1000))   # environ 2.7169, valeur approchée de e
```

**Approximation de e.** La suite $\left(\left(1 + \dfrac{1}{n}\right)^n\right)$ se rapproche de $\mathrm{e}$ quand $n$ devient grand (c'est exactement Euler avec $h = \dfrac{1}{n}$) :

```python
for n in [10, 100, 1000, 10**6]:
    print(n, (1 + 1/n)**n)   # 2.5937... ; 2.7048... ; 2.7169... ; 2.71828...
```

# Exercices

### Exercice 1 · ★☆☆☆☆

Écrire chaque expression sous la forme $\mathrm{e}^{\dots}$.

- a) $A = \mathrm{e}^3 \times \mathrm{e}^{-5}$
- b) $B = \dfrac{(\mathrm{e}^2)^3}{\mathrm{e}^4}$
- c) $C = \mathrm{e}^{x + 1} \times \mathrm{e}^{1 - x}$
- d) $D = \dfrac{\mathrm{e}^{2x} }{\mathrm{e}^{x - 1} }$

<details><summary>Corrigé</summary>

a) $A = \mathrm{e}^{3 - 5} = \mathrm{e}^{-2}$.

b) $B = \dfrac{\mathrm{e}^6}{\mathrm{e}^4} = \mathrm{e}^2$.

c) $C = \mathrm{e}^{x + 1 + 1 - x} = \mathrm{e}^2$.

d) $D = \mathrm{e}^{2x - (x - 1)} = \mathrm{e}^{x + 1}$.

</details>

### Exercice 2 · ★★☆☆☆

Résoudre dans $\mathbb{R}$.

- a) $\mathrm{e}^{2x - 1} = \mathrm{e}^{x + 3}$
- b) $\mathrm{e}^{x^2} = \mathrm{e}^{4x - 3}$
- c) $\mathrm{e}^{3x} \geq \mathrm{e}^{6 - x}$
- d) $\mathrm{e}^{x} = -2$

<details><summary>Corrigé</summary>

a) $2x - 1 = x + 3 \iff x = 4$. $\mathcal{S} = \{4\}$.

b) $x^2 = 4x - 3 \iff x^2 - 4x + 3 = 0 \iff (x - 1)(x - 3) = 0$. $\mathcal{S} = \{1\,;3\}$.

c) $\exp$ est strictement croissante : $3x \geq 6 - x \iff 4x \geq 6 \iff x \geq \dfrac{3}{2}$. $\mathcal{S} = \left[\dfrac{3}{2}\,;+\infty\right[$.

d) Une exponentielle est strictement positive : $\mathcal{S} = \varnothing$.

</details>

### Exercice 3 · ★★☆☆☆

Calculer la dérivée de chaque fonction définie sur $\mathbb{R}$.

- a) $f(x) = 3\mathrm{e}^{x} - 2x$
- b) $g(x) = \mathrm{e}^{-3x + 2}$
- c) $h(x) = (x^2 + 1)\mathrm{e}^{x}$
- d) $k(x) = \dfrac{1}{1 + \mathrm{e}^{x} }$

<details><summary>Corrigé</summary>

a) $f'(x) = 3\mathrm{e}^x - 2$.

b) $g'(x) = -3\mathrm{e}^{-3x + 2}$.

c) $h'(x) = 2x\,\mathrm{e}^x + (x^2 + 1)\mathrm{e}^x = (x^2 + 2x + 1)\mathrm{e}^x = (x + 1)^2\mathrm{e}^x$.

d) Forme $\dfrac{1}{v}$ avec $v(x) = 1 + \mathrm{e}^x$ : $k'(x) = -\dfrac{\mathrm{e}^x}{(1 + \mathrm{e}^x)^2}$.

</details>

### Exercice 4 · ★★★☆☆

Soit $f(x) = (x - 2)\mathrm{e}^{x}$ sur $\mathbb{R}$, de courbe $\mathcal{C}$.

1. Calculer $f'(x)$ et étudier les variations de $f$.
2. Déterminer l'équation de la tangente à $\mathcal{C}$ au point d'abscisse $0$.

<details><summary>Corrigé</summary>

1. $f'(x) = \mathrm{e}^x + (x - 2)\mathrm{e}^x = (x - 1)\mathrm{e}^x$. Comme $\mathrm{e}^x > 0$, $f'(x)$ a le signe de $x - 1$. $f$ est décroissante sur $]-\infty\,;1]$, croissante sur $[1\,;+\infty[$, de minimum $f(1) = -\mathrm{e}$.
2. $f(0) = -2$ et $f'(0) = -1$. Tangente : $y = -2 - x$, soit $y = -x - 2$.

</details>

### Exercice 5 · ★★★☆☆

Une population de bactéries est modélisée par $N(t) = 500\,\mathrm{e}^{0{,}3t}$, où $t$ est le temps en heures.

1. Donner $N(0)$ et le sens de variation de $N$.
2. Calculer $N(2)$ et $N(5)$, arrondis à l'unité.
3. On pose $u_n = N(n)$. Montrer que $(u_n)$ est géométrique et donner sa raison arrondie au millième. Quel est le pourcentage d'augmentation par heure ?

<details><summary>Corrigé</summary>

1. $N(0) = 500\,\mathrm{e}^0 = 500$. $N'(t) = 500 \times 0{,}3\,\mathrm{e}^{0{,}3t} = 150\,\mathrm{e}^{0{,}3t} > 0$ : $N$ est strictement croissante.
2. $N(2) = 500\,\mathrm{e}^{0{,}6} \approx 911$ et $N(5) = 500\,\mathrm{e}^{1{,}5} \approx 2241$.
3. $u_{n + 1} = 500\,\mathrm{e}^{0{,}3(n + 1)} = 500\,\mathrm{e}^{0{,}3n} \times \mathrm{e}^{0{,}3} = \mathrm{e}^{0{,}3}\,u_n$ : suite géométrique de raison $\mathrm{e}^{0{,}3} \approx 1{,}350$. La population augmente d'environ $35\,\%$ par heure.

</details>

### Exercice 6 · ★★★★☆

1. Développer $(X - 1)(X - \mathrm{e})$.
2. En posant $X = \mathrm{e}^x$, résoudre dans $\mathbb{R}$ l'équation $\mathrm{e}^{2x} - (1 + \mathrm{e})\mathrm{e}^x + \mathrm{e} = 0$.
3. Résoudre l'inéquation $\mathrm{e}^{2x} - (1 + \mathrm{e})\mathrm{e}^x + \mathrm{e} < 0$.

<details><summary>Corrigé</summary>

1. $(X - 1)(X - \mathrm{e}) = X^2 - (1 + \mathrm{e})X + \mathrm{e}$.
2. Comme $\mathrm{e}^{2x} = (\mathrm{e}^x)^2 = X^2$, l'équation s'écrit $(X - 1)(X - \mathrm{e}) = 0$, soit $\mathrm{e}^x = 1 = \mathrm{e}^0$ ou $\mathrm{e}^x = \mathrm{e}^1$. Donc $x = 0$ ou $x = 1$ : $\mathcal{S} = \{0\,;1\}$.
3. $(X - 1)(X - \mathrm{e}) < 0 \iff 1 < X < \mathrm{e}$ (trinôme négatif entre ses racines). Donc $\mathrm{e}^0 < \mathrm{e}^x < \mathrm{e}^1 \iff 0 < x < 1$ par stricte croissance de $\exp$. $\mathcal{S} = \,]0\,;1[$.

</details>

### Exercice 7 · ★★★★★

Soit $f(x) = \mathrm{e}^x - x - 1$ sur $\mathbb{R}$.

1. Étudier les variations de $f$ et en déduire que pour tout réel $x$, $\mathrm{e}^x \geq 1 + x$. Interpréter graphiquement.
2. En appliquant cette inégalité à $x = \dfrac{1}{n}$ ($n \geq 1$ entier), montrer que $\left(1 + \dfrac{1}{n}\right)^n \leq \mathrm{e}$.
3. En appliquant l'inégalité à $x = -\dfrac{1}{n + 1}$, montrer que $\mathrm{e} \leq \left(1 + \dfrac{1}{n}\right)^{n + 1}$. En déduire un encadrement de $\mathrm{e}$ pour $n = 100$.

<details><summary>Corrigé</summary>

1. $f'(x) = \mathrm{e}^x - 1$. Par stricte croissance de $\exp$, $\mathrm{e}^x - 1 \geq 0 \iff \mathrm{e}^x \geq \mathrm{e}^0 \iff x \geq 0$. $f$ décroît sur $]-\infty\,;0]$ et croît sur $[0\,;+\infty[$ : minimum $f(0) = 0$. Donc $f(x) \geq 0$, soit $\mathrm{e}^x \geq 1 + x$. La courbe de $\exp$ est au-dessus de sa tangente en $0$, d'équation $y = x + 1$.
2. $\mathrm{e}^{1/n} \geq 1 + \dfrac{1}{n} > 0$. En élevant à la puissance $n$ (nombres positifs) : $\mathrm{e} = \left(\mathrm{e}^{1/n}\right)^n \geq \left(1 + \dfrac{1}{n}\right)^n$.
3. $\mathrm{e}^{-1/(n + 1)} \geq 1 - \dfrac{1}{n + 1} = \dfrac{n}{n + 1} > 0$. En passant à l'inverse (nombres positifs) : $\mathrm{e}^{1/(n + 1)} \leq \dfrac{n + 1}{n} = 1 + \dfrac{1}{n}$, puis à la puissance $n + 1$ : $\mathrm{e} \leq \left(1 + \dfrac{1}{n}\right)^{n + 1}$. Pour $n = 100$ : $1{,}01^{100} \approx 2{,}7048$ et $1{,}01^{101} \approx 2{,}7319$, donc $2{,}704 \leq \mathrm{e} \leq 2{,}732$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $\mathrm{e}^0$ <details><summary>Réponse</summary>$1$</details>
2. $\mathrm{e}^{3} \times \mathrm{e}^{-3}$ <details><summary>Réponse</summary>$1$</details>
3. $\dfrac{\mathrm{e}^7}{\mathrm{e}^2}$ <details><summary>Réponse</summary>$\mathrm{e}^5$</details>
4. $(\mathrm{e}^{x})^3$ <details><summary>Réponse</summary>$\mathrm{e}^{3x}$</details>
5. Dérivée de $\mathrm{e}^{4x}$ <details><summary>Réponse</summary>$4\mathrm{e}^{4x}$</details>
6. Dérivée de $\mathrm{e}^{-x}$ <details><summary>Réponse</summary>$-\mathrm{e}^{-x}$</details>
7. Dérivée de $x\,\mathrm{e}^x$ <details><summary>Réponse</summary>$(x + 1)\mathrm{e}^x$</details>
8. Signe de $\mathrm{e}^{x}$ <details><summary>Réponse</summary>Strictement positif pour tout réel $x$.</details>
9. Résoudre $\mathrm{e}^{x} = 1$ <details><summary>Réponse</summary>$x = 0$</details>
10. Résoudre $\mathrm{e}^{2x} < \mathrm{e}^{x + 3}$ <details><summary>Réponse</summary>$x < 3$</details>
11. Sens de variation de $t \mapsto \mathrm{e}^{-0{,}5t}$ <details><summary>Réponse</summary>Strictement décroissante.</details>
12. Raison de la suite géométrique $(\mathrm{e}^{2n})$ <details><summary>Réponse</summary>$\mathrm{e}^2$</details>

# Fiches méthodes

## Simplifier une expression avec des exponentielles

1. Tout écrire comme des puissances de $\mathrm{e}$ : $\dfrac{1}{\mathrm{e}^a} = \mathrm{e}^{-a}$, $(\mathrm{e}^a)^n = \mathrm{e}^{na}$.
2. Additionner les exposants pour un produit, les soustraire pour un quotient.
3. Attention : $\mathrm{e}^a + \mathrm{e}^b$ **ne se simplifie pas** en $\mathrm{e}^{a + b}$.

## Résoudre une équation ou une inéquation

1. Mettre chaque membre sous la forme $\mathrm{e}^{A}$ (en écrivant $1 = \mathrm{e}^0$, $\mathrm{e} = \mathrm{e}^1$ si besoin).
2. Utiliser $\mathrm{e}^A = \mathrm{e}^B \iff A = B$ et $\mathrm{e}^A < \mathrm{e}^B \iff A < B$ (le sens est conservé).
3. Si l'équation contient $\mathrm{e}^{2x}$ et $\mathrm{e}^x$ : poser $X = \mathrm{e}^x > 0$, résoudre le trinôme, rejeter les solutions $X \leq 0$.
4. Se rappeler que $\mathrm{e}^A = k$ avec $k \leq 0$ n'a **aucune** solution.

## Étudier une fonction du type $u(x)\,\mathrm{e}^{ax + b}$

1. Dériver avec la règle du produit et $\left(\mathrm{e}^{ax + b}\right)' = a\,\mathrm{e}^{ax + b}$.
2. **Factoriser** par l'exponentielle : $f'(x) = (\dots)\,\mathrm{e}^{ax + b}$.
3. L'exponentielle étant strictement positive, $f'(x)$ a le signe de la parenthèse.
4. Dresser le tableau de variations et calculer les extremums.

## Modéliser une évolution exponentielle

1. Repérer la forme $f(t) = C\,\mathrm{e}^{kt}$ : $C = f(0)$ est la valeur initiale.
2. $k > 0$ : croissance ; $k < 0$ : décroissance.
3. Aux instants entiers, $(f(n))$ est géométrique de raison $q = \mathrm{e}^{k}$ ; le taux d'évolution par unité de temps est $q - 1$.
