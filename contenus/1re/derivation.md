# Cours

## 1. Taux de variation et sécante

Soit $f$ une fonction définie sur un intervalle $I$, $a \in I$ et $h \neq 0$ tel que $a + h \in I$.

**Définition.** Le **taux de variation** de $f$ entre $a$ et $a + h$ est

$$\tau(h) = \frac{f(a + h) - f(a)}{h}.$$

C'est le **coefficient directeur (pente) de la sécante** $(AM)$, où $A(a\,;f(a))$ et $M(a + h\,;f(a + h))$ sont deux points de la courbe de $f$.

> **Exemple.** $f(x) = x^2$ et $a = 1$ : $f(1 + h) - f(1) = 1 + 2h + h^2 - 1 = 2h + h^2$, donc $\tau(h) = 2 + h$. Pour $h = 0{,}1$, la sécante a pour pente $2{,}1$ ; pour $h = 0{,}01$, $2{,}01$.

En cinématique, si $d(t)$ est la distance parcourue à l'instant $t$, le taux de variation entre $t$ et $t + h$ est une **vitesse moyenne**.

## 2. Nombre dérivé

**Définition.** $f$ est **dérivable en $a$** si le taux de variation $\tau(h)$ se rapproche d'un nombre réel $\ell$ lorsque $h$ se rapproche de $0$. Ce nombre est le **nombre dérivé de $f$ en $a$**, noté $f'(a)$ :

$$f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}.$$

**Interprétations.** $f'(a)$ est la **pente de la tangente** à la courbe au point d'abscisse $a$ ; c'est une **vitesse instantanée** si $f$ est une distance fonction du temps ; c'est le **coût marginal** si $f$ est un coût fonction de la quantité produite.

*Démonstration : fonction carré.* Pour $f(x) = x^2$ : $\dfrac{(a + h)^2 - a^2}{h} = \dfrac{2ah + h^2}{h} = 2a + h$, qui tend vers $2a$. Donc $f'(a) = 2a$.

*Démonstration : fonction inverse.* Pour $f(x) = \dfrac{1}{x}$ et $a \neq 0$ :
$$\frac{1}{h}\left(\frac{1}{a + h} - \frac{1}{a}\right) = \frac{1}{h} \times \frac{a - (a + h)}{a(a + h)} = \frac{-1}{a(a + h)},$$
qui tend vers $-\dfrac{1}{a^2}$. Donc $f'(a) = -\dfrac{1}{a^2}$.

*Démonstration : la racine carrée n'est pas dérivable en $0$.* Pour $h > 0$ : $\dfrac{\sqrt{h} - \sqrt{0} }{h} = \dfrac{\sqrt{h} }{h} = \dfrac{1}{\sqrt{h} }$, qui devient aussi grand que l'on veut quand $h$ se rapproche de $0$ : il n'y a pas de limite finie. La courbe admet en $0$ une tangente **verticale**.

> **Exemple : valeur absolue.** $f(x) = |x|$ ($f(x) = x$ si $x \geq 0$, $f(x) = -x$ si $x < 0$). En $0$ : $\dfrac{|h|}{h}$ vaut $1$ si $h > 0$ et $-1$ si $h < 0$. Il n'y a pas de limite commune : **la valeur absolue n'est pas dérivable en $0$** (sa courbe, en forme de « V », a un point anguleux).

## 3. Tangente à une courbe

La **tangente** à la courbe de $f$ au point $A(a\,;f(a))$ est la droite passant par $A$ de coefficient directeur $f'(a)$ : c'est la « position limite » des sécantes $(AM)$ quand $M$ se rapproche de $A$.

**Théorème.** Son équation est $\quad y = f(a) + f'(a)(x - a)$.

*Démonstration.* La tangente n'est pas verticale, son équation est de la forme $y = f'(a)x + p$. Elle passe par $A$ : $f(a) = f'(a)a + p$, donc $p = f(a) - f'(a)a$, et $y = f'(a)x + f(a) - f'(a)a = f(a) + f'(a)(x - a)$.

> **Exemple.** $f(x) = x^2$ en $a = 3$ : $f(3) = 9$ et $f'(3) = 6$. Tangente : $y = 9 + 6(x - 3)$, soit $y = 6x - 9$.

## 4. Fonction dérivée et dérivées usuelles

$f$ est **dérivable sur $I$** si elle est dérivable en tout $a \in I$. La **fonction dérivée** $f'$ associe à tout $x \in I$ le nombre $f'(x)$.

| $f(x)$ | $k$ | $mx + p$ | $x^2$ | $x^3$ | $x^n$ ($n \in \mathbb{Z}$) | $\dfrac{1}{x}$ | $\sqrt{x}$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | $0$ | $m$ | $2x$ | $3x^2$ | $nx^{n-1}$ | $-\dfrac{1}{x^2}$ | $\dfrac{1}{2\sqrt{x} }$ |
| Sur | $\mathbb{R}$ | $\mathbb{R}$ | $\mathbb{R}$ | $\mathbb{R}$ | $\mathbb{R}$ ou $\mathbb{R}^*$ si $n < 0$ | $\mathbb{R}^*$ | $]0\,;+\infty[$ |

> **Exemple.** $\dfrac{1}{x^3} = x^{-3}$, donc sa dérivée est $-3x^{-4} = -\dfrac{3}{x^4}$ sur $\mathbb{R}^*$.

## 5. Opérations sur les fonctions dérivables

$u$ et $v$ sont dérivables sur $I$, $k$ est un réel.

| Fonction | $u + v$ | $ku$ | $uv$ | $\dfrac{1}{v}$ ($v \neq 0$) | $\dfrac{u}{v}$ ($v \neq 0$) | $x \mapsto g(ax + b)$ |
|---|---|---|---|---|---|---|
| Dérivée | $u' + v'$ | $ku'$ | $u'v + uv'$ | $-\dfrac{v'}{v^2}$ | $\dfrac{u'v - uv'}{v^2}$ | $x \mapsto a\,g'(ax + b)$ |

*Démonstration : dérivée d'un produit.* En $a \in I$ :
$$\frac{u(a + h)v(a + h) - u(a)v(a)}{h} = \frac{u(a + h) - u(a)}{h} \times v(a + h) + u(a) \times \frac{v(a + h) - v(a)}{h}.$$
Quand $h$ tend vers $0$, le premier quotient tend vers $u'(a)$, $v(a + h)$ tend vers $v(a)$ (admis) et le second quotient tend vers $v'(a)$. D'où $(uv)'(a) = u'(a)v(a) + u(a)v'(a)$.

> **Exemple.** $f(x) = (x^2 + 1)\sqrt{x}$ sur $]0\,;+\infty[$ : $f'(x) = 2x\sqrt{x} + (x^2 + 1) \times \dfrac{1}{2\sqrt{x} }$.

> **Exemple.** $g(x) = \dfrac{2x - 1}{x + 3}$ sur $]-3\,;+\infty[$ : $g'(x) = \dfrac{2(x + 3) - (2x - 1) \times 1}{(x + 3)^2} = \dfrac{7}{(x + 3)^2}$.

> **Exemple.** $k(x) = (4x + 1)^2$ : avec $g(X) = X^2$, $a = 4$, $b = 1$, on obtient $k'(x) = 4 \times 2(4x + 1) = 8(4x + 1)$.

## 6. Algorithme : pentes des sécantes

Le programme suivant affiche la liste des coefficients directeurs des sécantes entre $a$ et $a + h$ pour des pas $h$ de plus en plus petits. On « voit » le nombre dérivé apparaître.

```python
def f(x):
    return x**2

def pentes(a, n):
    L = []
    h = 1
    for k in range(n):
        L.append((f(a + h) - f(a)) / h)
        h = h / 10
    return L

print(pentes(1, 5))   # environ [3.0, 2.1, 2.01, 2.001, 2.0001]
```

# Exercices

### Exercice 1 · ★☆☆☆☆

Calculer la dérivée de chaque fonction sur l'intervalle indiqué.

- a) $f(x) = 3x^2 - 5x + 2$ sur $\mathbb{R}$
- b) $g(x) = x^3 - 4x + \dfrac{1}{x}$ sur $]0\,;+\infty[$
- c) $h(x) = 6\sqrt{x}$ sur $]0\,;+\infty[$
- d) $k(x) = \dfrac{2}{x^3}$ sur $]0\,;+\infty[$

<details><summary>Corrigé</summary>

a) $f'(x) = 6x - 5$.

b) $g'(x) = 3x^2 - 4 - \dfrac{1}{x^2}$.

c) $h'(x) = 6 \times \dfrac{1}{2\sqrt{x} } = \dfrac{3}{\sqrt{x} }$.

d) $k(x) = 2x^{-3}$, donc $k'(x) = 2 \times (-3)x^{-4} = -\dfrac{6}{x^4}$.

</details>

### Exercice 2 · ★★☆☆☆

Soit $f(x) = x^2 - 3x$.

1. Calculer le taux de variation de $f$ entre $1$ et $1 + h$ ($h \neq 0$).
2. En déduire que $f$ est dérivable en $1$ et donner $f'(1)$.

<details><summary>Corrigé</summary>

1. $f(1 + h) = (1 + h)^2 - 3(1 + h) = h^2 - h - 2$ et $f(1) = -2$. Donc $f(1 + h) - f(1) = h^2 - h$ et $\tau(h) = \dfrac{h^2 - h}{h} = h - 1$.
2. Quand $h$ tend vers $0$, $h - 1$ tend vers $-1$. Donc $f$ est dérivable en $1$ et $f'(1) = -1$.

</details>

### Exercice 3 · ★★☆☆☆

Soit $f(x) = x^3 - 2x$. Déterminer l'équation de la tangente à sa courbe au point d'abscisse $1$, puis au point d'abscisse $0$.

<details><summary>Corrigé</summary>

$f'(x) = 3x^2 - 2$.

- En $1$ : $f(1) = -1$ et $f'(1) = 1$. Tangente : $y = -1 + 1 \times (x - 1)$, soit $y = x - 2$.
- En $0$ : $f(0) = 0$ et $f'(0) = -2$. Tangente : $y = -2x$.

</details>

### Exercice 4 · ★★★☆☆

Calculer la dérivée de chaque fonction.

- a) $f(x) = (2x + 1)\sqrt{x}$ sur $]0\,;+\infty[$
- b) $g(x) = \dfrac{3x - 1}{x + 2}$ sur $]-2\,;+\infty[$
- c) $h(x) = (5x - 2)^3$ sur $\mathbb{R}$
- d) $k(x) = \sqrt{4 - 2x}$ sur $]-\infty\,;2[$

<details><summary>Corrigé</summary>

a) Produit : $f'(x) = 2\sqrt{x} + (2x + 1) \times \dfrac{1}{2\sqrt{x} } = \dfrac{4x + 2x + 1}{2\sqrt{x} } = \dfrac{6x + 1}{2\sqrt{x} }$.

b) Quotient : $g'(x) = \dfrac{3(x + 2) - (3x - 1) \times 1}{(x + 2)^2} = \dfrac{7}{(x + 2)^2}$.

c) Forme $g(ax + b)$ avec $g(X) = X^3$, $a = 5$ : $h'(x) = 5 \times 3(5x - 2)^2 = 15(5x - 2)^2$.

d) Forme $g(ax + b)$ avec $g(X) = \sqrt{X}$, $a = -2$ : $k'(x) = -2 \times \dfrac{1}{2\sqrt{4 - 2x} } = -\dfrac{1}{\sqrt{4 - 2x} }$.

</details>

### Exercice 5 · ★★★☆☆

Une bille lâchée sans vitesse initiale parcourt $d(t) = 5t^2$ mètres en $t$ secondes.

1. Calculer sa vitesse moyenne entre $t = 1$ et $t = 3$.
2. Calculer sa vitesse instantanée à $t = 3$.
3. Calculer le taux de variation de $d$ entre $3$ et $3 + h$ et retrouver le résultat précédent.

<details><summary>Corrigé</summary>

1. $\dfrac{d(3) - d(1)}{3 - 1} = \dfrac{45 - 5}{2} = 20$ m/s.
2. $d'(t) = 10t$, donc $d'(3) = 30$ m/s.
3. $d(3 + h) - d(3) = 5(9 + 6h + h^2) - 45 = 30h + 5h^2$, donc $\tau(h) = 30 + 5h$, qui tend vers $30$ quand $h$ tend vers $0$.

</details>

### Exercice 6 · ★★★★☆

Soit $f(x) = x^2 - 4x + 1$, de courbe $\mathcal{C}$.

1. Déterminer le point de $\mathcal{C}$ où la tangente est parallèle à la droite $y = 2x + 3$, et l'équation de cette tangente.
2. Déterminer les tangentes à $\mathcal{C}$ qui passent par l'origine $O$.

<details><summary>Corrigé</summary>

1. $f'(x) = 2x - 4$. Tangente parallèle : $f'(a) = 2 \iff a = 3$. Point $(3\,;-2)$, tangente $y = -2 + 2(x - 3)$, soit $y = 2x - 8$.
2. La tangente en $a$ a pour équation $y = f(a) + f'(a)(x - a)$. Elle passe par $O$ si $0 = f(a) - af'(a) = a^2 - 4a + 1 - a(2a - 4) = 1 - a^2$, soit $a = 1$ ou $a = -1$.
   - $a = 1$ : $f(1) = -2$, $f'(1) = -2$, tangente $y = -2x$.
   - $a = -1$ : $f(-1) = 6$, $f'(-1) = -6$, tangente $y = -6x$.

</details>

### Exercice 7 · ★★★★★

Soit $f(x) = x\sqrt{x}$ sur $[0\,;+\infty[$, de courbe $\mathcal{C}$.

1. À l'aide du taux de variation, montrer que $f$ est dérivable en $0$ et donner $f'(0)$. Interpréter.
2. Calculer $f'(x)$ pour $x > 0$.
3. Déterminer l'équation de la tangente à $\mathcal{C}$ au point d'abscisse $4$.

<details><summary>Corrigé</summary>

1. Pour $h > 0$ : $\dfrac{f(h) - f(0)}{h} = \dfrac{h\sqrt{h} }{h} = \sqrt{h}$, qui tend vers $0$. Donc $f$ est dérivable en $0$ et $f'(0) = 0$ : la tangente en l'origine est **horizontale** (l'axe des abscisses), alors que $\sqrt{\cdot}$ seule n'est pas dérivable en $0$.
2. Produit : $f'(x) = \sqrt{x} + x \times \dfrac{1}{2\sqrt{x} } = \sqrt{x} + \dfrac{\sqrt{x} }{2} = \dfrac{3}{2}\sqrt{x}$.
3. $f(4) = 4 \times 2 = 8$ et $f'(4) = \dfrac{3}{2} \times 2 = 3$. Tangente : $y = 8 + 3(x - 4)$, soit $y = 3x - 4$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Dérivée de $x^5$ <details><summary>Réponse</summary>$5x^4$</details>
2. Dérivée de $\dfrac{1}{x}$ <details><summary>Réponse</summary>$-\dfrac{1}{x^2}$</details>
3. Dérivée de $\sqrt{x}$ <details><summary>Réponse</summary>$\dfrac{1}{2\sqrt{x} }$</details>
4. Dérivée de $7x^2 - 3x + 4$ <details><summary>Réponse</summary>$14x - 3$</details>
5. Dérivée de $\dfrac{1}{x^2}$ <details><summary>Réponse</summary>$-\dfrac{2}{x^3}$</details>
6. Dérivée de $(3x + 2)^2$ <details><summary>Réponse</summary>$6(3x + 2)$</details>
7. Dérivée de $x\sqrt{x}$ ? (penser au produit) <details><summary>Réponse</summary>$\dfrac{3}{2}\sqrt{x}$</details>
8. Taux de variation de $x \mapsto x^2$ entre $2$ et $5$ <details><summary>Réponse</summary>$\dfrac{25 - 4}{3} = 7$</details>
9. $f(2) = 5$ et $f'(2) = -1$ : équation de la tangente en $2$ ? <details><summary>Réponse</summary>$y = -x + 7$</details>
10. Tangente horizontale en $a$ : que vaut $f'(a)$ ? <details><summary>Réponse</summary>$0$</details>
11. La fonction $x \mapsto |x|$ est-elle dérivable en $0$ ? <details><summary>Réponse</summary>Non (point anguleux).</details>
12. Dérivée de $\dfrac{1}{v}$ ? <details><summary>Réponse</summary>$-\dfrac{v'}{v^2}$</details>

# Fiches méthodes

## Calculer un nombre dérivé à partir de la définition

1. Calculer $f(a + h)$ et $f(a)$, puis la différence $f(a + h) - f(a)$ en développant.
2. Diviser par $h$ et **simplifier** (mettre $h$ en facteur au numérateur, ou réduire au même dénominateur pour une fraction).
3. Faire tendre $h$ vers $0$ dans l'expression simplifiée : la valeur obtenue est $f'(a)$.

## Déterminer l'équation d'une tangente

1. Calculer $f(a)$.
2. Calculer $f'(x)$, puis $f'(a)$.
3. Écrire $y = f(a) + f'(a)(x - a)$ et développer sous la forme $y = mx + p$.
4. Vérifier : la droite passe bien par le point $(a\,;f(a))$.

## Lire un nombre dérivé sur un graphique

1. Repérer la tangente au point d'abscisse $a$.
2. Choisir deux points de la tangente bien placés sur le quadrillage.
3. $f'(a) = \dfrac{\Delta y}{\Delta x}$ (déplacement vertical sur déplacement horizontal) ; tangente horizontale → $f'(a) = 0$.
4. Pour **tracer** une tangente connaissant $f'(a) = \dfrac{p}{q}$ : partir du point $A$, avancer de $q$ unités, monter de $p$ unités (descendre si $p < 0$).

## Choisir la bonne formule de dérivation

1. Identifier la **structure** de l'expression : somme, produit, quotient, inverse, ou fonction de $ax + b$.
2. Nommer $u$ et $v$ (ou $g$, $a$, $b$) et calculer $u'$, $v'$ séparément.
3. Appliquer la formule ; pour un quotient, le dénominateur $v^2$ **ne se développe pas**.
4. Simplifier le numérateur et, si possible, factoriser : c'est utile pour étudier le signe.
