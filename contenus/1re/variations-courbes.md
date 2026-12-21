# Cours

## 1. Signe de la dérivée et sens de variation

**Théorème (admis).** Soit $f$ dérivable sur un intervalle $I$.
- Si $f'(x) \geq 0$ pour tout $x \in I$, alors $f$ est **croissante** sur $I$.
- Si $f'(x) \leq 0$ pour tout $x \in I$, alors $f$ est **décroissante** sur $I$.
- $f$ est **constante** sur $I$ si et seulement si $f'(x) = 0$ pour tout $x \in I$.

Si $f' > 0$ sur $I$ (sauf éventuellement en des points isolés où elle s'annule), $f$ est **strictement croissante** sur $I$ ; de même pour la stricte décroissance.

Intuitivement : la pente des tangentes est positive là où la courbe « monte ».

> **Exemple.** $f(x) = x^3$ : $f'(x) = 3x^2 \geq 0$ et ne s'annule qu'en $0$, donc $f$ est strictement croissante sur $\mathbb{R}$.

Attention : le théorème s'applique sur un **intervalle**. $x \mapsto \dfrac{1}{x}$ a une dérivée négative sur $\mathbb{R}^*$, elle est décroissante sur $]-\infty\,;0[$ et sur $]0\,;+\infty[$, mais pas sur $\mathbb{R}^*$ (car $-1 < 1$ et $f(-1) < f(1)$).

## 2. Extremums et tangente

**Définition.** $f$ admet un **maximum local** en $a$ s'il existe un intervalle ouvert $J$ contenant $a$ tel que $f(x) \leq f(a)$ pour tout $x \in J$. Même définition pour un **minimum local** avec $f(x) \geq f(a)$.

**Propriété.** Si $f$ est dérivable sur un intervalle ouvert $I$ et admet un extremum local en $a \in I$, alors $f'(a) = 0$ : la **tangente** au point d'abscisse $a$ est **horizontale**.

**La réciproque est fausse** : pour $f(x) = x^3$, $f'(0) = 0$ mais $0$ n'est pas un extremum.

**Propriété.** Si $f'$ **s'annule en changeant de signe** en $a$, alors $f$ admet un extremum local en $a$ (maximum si $f'$ passe de $+$ à $-$, minimum si $f'$ passe de $-$ à $+$).

## 3. Étudier les variations : le tableau de variations

> **Exemple.** $f(x) = x^3 - 3x + 1$ sur $\mathbb{R}$. $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$, polynôme du second degré positif à l'extérieur des racines $-1$ et $1$. On calcule $f(-1) = 3$ et $f(1) = -1$.

| $x$ | $-\infty$ | | $-1$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| signe de $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| variations de $f$ | | ↗ | $3$ | ↘ | $-1$ | ↗ | |

> $f$ admet un maximum local $3$ en $-1$ et un minimum local $-1$ en $1$.

## 4. Fonction polynôme du second degré

Soit $f(x) = ax^2 + bx + c$ avec $a \neq 0$. Alors $f'(x) = 2ax + b$ s'annule en $\alpha = -\dfrac{b}{2a}$.

- Si $a > 0$ : $f$ est décroissante sur $]-\infty\,;\alpha]$ puis croissante sur $[\alpha\,;+\infty[$ ; **minimum** $f(\alpha)$. Parabole tournée vers le haut.
- Si $a < 0$ : $f$ est croissante puis décroissante ; **maximum** $f(\alpha)$. Parabole tournée vers le bas.

Le point $S(\alpha\,;f(\alpha))$ est le **sommet** de la parabole ; la tangente y est horizontale.

> **Exemple.** $f(x) = 2x^2 - 8x + 3$ : $f'(x) = 4x - 8$ s'annule en $2$. Comme $a = 2 > 0$, $f$ admet un minimum $f(2) = -5$.

## 5. Établir une inégalité

Pour montrer $f(x) \leq g(x)$ sur $I$, on étudie les variations de $d = g - f$ et on montre que son **minimum est positif**.

> **Exemple.** Montrons que pour tout $x \geq 0$, $\sqrt{x} \leq \dfrac{x + 1}{2}$. Soit $d(x) = \dfrac{x + 1}{2} - \sqrt{x}$. Pour $x > 0$ : $d'(x) = \dfrac{1}{2} - \dfrac{1}{2\sqrt{x} } = \dfrac{\sqrt{x} - 1}{2\sqrt{x} }$, du signe de $\sqrt{x} - 1$ : négatif sur $]0\,;1]$, positif sur $[1\,;+\infty[$. Le minimum de $d$ est $d(1) = 0$, donc $d(x) \geq 0$.

## 6. Position relative de deux courbes

Pour comparer les courbes $\mathcal{C}_f$ et $\mathcal{C}_g$, on étudie le **signe de $f(x) - g(x)$** :
- $f(x) - g(x) > 0$ : $\mathcal{C}_f$ est **au-dessus** de $\mathcal{C}_g$ ;
- $f(x) - g(x) < 0$ : $\mathcal{C}_f$ est **en dessous** ;
- $f(x) = g(x)$ : les courbes se **coupent**.

> **Exemple.** $f(x) = \dfrac{1}{x}$ et sa tangente en $1$ : $T : y = -x + 2$. Pour $x \neq 0$, $f(x) - (-x + 2) = \dfrac{1 + x^2 - 2x}{x} = \dfrac{(x - 1)^2}{x}$. La courbe est au-dessus de $T$ sur $]0\,;+\infty[$ et en dessous sur $]-\infty\,;0[$.

## 7. Optimisation

Résoudre un problème d'optimisation : choisir une variable $x$, exprimer la grandeur à optimiser comme une fonction $f(x)$ sur un intervalle adapté, puis chercher l'extremum de $f$ grâce à ses variations.

> **Exemple.** Un rectangle a un périmètre de $20$ cm. Si un côté mesure $x$, l'autre mesure $10 - x$ et l'aire vaut $A(x) = x(10 - x) = -x^2 + 10x$ sur $]0\,;10[$. $A'(x) = -2x + 10$ s'annule en $5$ : l'aire est maximale ($25$ cm²) pour le carré de côté $5$.

## 8. Algorithme : méthode de Newton

Pour approcher une solution de $f(x) = 0$, on part de $x_0$ et on remplace la courbe par sa tangente : l'abscisse où la tangente en $x_n$ coupe l'axe des abscisses est
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)} \qquad (f'(x_n) \neq 0).$$

Avec $f(x) = x^2 - 2$ et $x_0 = 1$, on approche $\sqrt{2}$ très rapidement :

```python
def f(x):
    return x**2 - 2

def fp(x):
    return 2*x

x = 1
for k in range(4):
    x = x - f(x) / fp(x)
    print(x)   # 1.5 ; 1.41666... ; 1.4142156... ; 1.4142135623...
```

# Exercices

### Exercice 1 · ★☆☆☆☆

Soit $f(x) = x^2 - 6x + 5$ sur $\mathbb{R}$. Étudier les variations de $f$ et préciser son extremum.

<details><summary>Corrigé</summary>

$f'(x) = 2x - 6$, négatif sur $]-\infty\,;3]$ et positif sur $[3\,;+\infty[$. Donc $f$ est décroissante sur $]-\infty\,;3]$ et croissante sur $[3\,;+\infty[$. Elle admet un minimum en $3$ : $f(3) = 9 - 18 + 5 = -4$.

</details>

### Exercice 2 · ★★☆☆☆

Soit $f(x) = 2x^3 - 3x^2 - 12x + 1$ sur $\mathbb{R}$. Dresser son tableau de variations et donner ses extremums locaux.

<details><summary>Corrigé</summary>

$f'(x) = 6x^2 - 6x - 12 = 6(x^2 - x - 2) = 6(x + 1)(x - 2)$. Ce trinôme est positif à l'extérieur des racines $-1$ et $2$.

| $x$ | $-\infty$ | | $-1$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| signe de $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| variations de $f$ | | ↗ | $8$ | ↘ | $-19$ | ↗ | |

$f(-1) = -2 - 3 + 12 + 1 = 8$ (maximum local) et $f(2) = 16 - 12 - 24 + 1 = -19$ (minimum local).

</details>

### Exercice 3 · ★★☆☆☆

Soit $f(x) = x + \dfrac{4}{x}$ sur $]0\,;+\infty[$.

1. Étudier les variations de $f$.
2. En déduire que pour tout $x > 0$, $x + \dfrac{4}{x} \geq 4$.

<details><summary>Corrigé</summary>

1. $f'(x) = 1 - \dfrac{4}{x^2} = \dfrac{x^2 - 4}{x^2} = \dfrac{(x - 2)(x + 2)}{x^2}$. Sur $]0\,;+\infty[$, $x + 2 > 0$ et $x^2 > 0$ : $f'(x)$ a le signe de $x - 2$. $f$ est décroissante sur $]0\,;2]$ et croissante sur $[2\,;+\infty[$.
2. $f$ admet donc un minimum en $2$ : $f(2) = 2 + 2 = 4$. Ainsi $f(x) \geq 4$ pour tout $x > 0$.

</details>

### Exercice 4 · ★★★☆☆

Soit $f(x) = \dfrac{x^2 + 3}{x - 1}$ sur $]1\,;+\infty[$.

1. Montrer que $f'(x) = \dfrac{(x - 3)(x + 1)}{(x - 1)^2}$.
2. En déduire les variations de $f$ et son minimum.

<details><summary>Corrigé</summary>

1. $f'(x) = \dfrac{2x(x - 1) - (x^2 + 3) \times 1}{(x - 1)^2} = \dfrac{x^2 - 2x - 3}{(x - 1)^2}$, et $(x - 3)(x + 1) = x^2 - 2x - 3$.
2. Sur $]1\,;+\infty[$, $x + 1 > 0$ et $(x - 1)^2 > 0$ : $f'(x)$ a le signe de $x - 3$. $f$ est décroissante sur $]1\,;3]$ et croissante sur $[3\,;+\infty[$. Minimum : $f(3) = \dfrac{12}{2} = 6$.

</details>

### Exercice 5 · ★★★☆☆

Soit $f(x) = x^3 - 3x$, de courbe $\mathcal{C}$.

1. Déterminer l'équation de la tangente $T$ à $\mathcal{C}$ au point d'abscisse $1$.
2. Vérifier que $f(x) + 2 = (x - 1)^2(x + 2)$.
3. En déduire la position relative de $\mathcal{C}$ et $T$.

<details><summary>Corrigé</summary>

1. $f'(x) = 3x^2 - 3$, $f(1) = -2$ et $f'(1) = 0$. Tangente horizontale : $T : y = -2$.
2. $(x - 1)^2(x + 2) = (x^2 - 2x + 1)(x + 2) = x^3 + 2x^2 - 2x^2 - 4x + x + 2 = x^3 - 3x + 2 = f(x) + 2$.
3. $(x - 1)^2 \geq 0$, donc $f(x) - (-2)$ a le signe de $x + 2$ (et s'annule en $1$). $\mathcal{C}$ est en dessous de $T$ sur $]-\infty\,;-2[$, au-dessus sur $]-2\,;+\infty[$ ; elles se coupent en $x = -2$ et se touchent en $x = 1$.

</details>

### Exercice 6 · ★★★★☆

Dans une plaque carrée de carton de $30$ cm de côté, on découpe aux quatre coins un carré de côté $x$ cm, puis on relève les bords pour former une boîte sans couvercle.

1. Montrer que le volume de la boîte est $V(x) = x(30 - 2x)^2$, avec $x \in\, ]0\,;15[$.
2. Montrer que $V'(x) = 12(x - 5)(x - 15)$.
3. Pour quelle valeur de $x$ le volume est-il maximal ? Quel est ce volume ?

<details><summary>Corrigé</summary>

1. Le fond est un carré de côté $30 - 2x$ et la hauteur vaut $x$ : $V(x) = x(30 - 2x)^2$. Il faut $x > 0$ et $30 - 2x > 0$, soit $x \in\, ]0\,;15[$.
2. $V(x) = x(900 - 120x + 4x^2) = 4x^3 - 120x^2 + 900x$, donc $V'(x) = 12x^2 - 240x + 900 = 12(x^2 - 20x + 75) = 12(x - 5)(x - 15)$.
3. Sur $]0\,;15[$, $x - 15 < 0$ : $V'(x)$ a le signe contraire de $x - 5$. $V$ est croissante sur $]0\,;5]$, décroissante sur $[5\,;15[$. Volume maximal pour $x = 5$ : $V(5) = 5 \times 20^2 = 2000$ cm³ (soit $2$ L).

</details>

### Exercice 7 · ★★★★★

Une entreprise fabrique $q$ centaines d'objets par jour, avec $q \in [0\,;10]$. Le coût total, en milliers d'euros, est $C(q) = q^3 - 12q^2 + 50q + 20$. Chaque centaine d'objets est vendue $29$ milliers d'euros.

1. Exprimer le bénéfice $B(q)$ et montrer que $B'(q) = -3(q - 1)(q - 7)$.
2. Étudier les variations de $B$ sur $[0\,;10]$. Quelle production maximise le bénéfice ? Quel est ce bénéfice maximal ?
3. Le **coût marginal** est $C'(q)$. Calculer $C'(7)$ et comparer au prix de vente. Interpréter.

<details><summary>Corrigé</summary>

1. $B(q) = 29q - C(q) = -q^3 + 12q^2 - 21q - 20$. $B'(q) = -3q^2 + 24q - 21 = -3(q^2 - 8q + 7) = -3(q - 1)(q - 7)$.
2. $B'(q)$ est négatif à l'extérieur des racines (coefficient $-3 < 0$) : $B$ décroît sur $[0\,;1]$, croît sur $[1\,;7]$, décroît sur $[7\,;10]$. On calcule $B(0) = -20$, $B(1) = -30$, $B(7) = -343 + 588 - 147 - 20 = 78$, $B(10) = -30$. Le maximum est $B(7) = 78$ : il faut produire $700$ objets, pour un bénéfice de $78\,000$ euros.
3. $C'(q) = 3q^2 - 24q + 50$, donc $C'(7) = 147 - 168 + 50 = 29$ : au maximum du bénéfice, le coût marginal est égal au prix de vente. Produire un peu plus coûterait plus que ce que cela rapporte.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $f'(x) > 0$ sur $I$ : sens de variation de $f$ ? <details><summary>Réponse</summary>Strictement croissante sur $I$.</details>
2. $f'(x) = 0$ pour tout $x$ de $I$ : que dire de $f$ ? <details><summary>Réponse</summary>$f$ est constante sur $I$.</details>
3. Abscisse du sommet de $x \mapsto 3x^2 - 12x + 1$ <details><summary>Réponse</summary>$2$</details>
4. $x \mapsto -x^2 + 4x$ admet-elle un minimum ou un maximum ? <details><summary>Réponse</summary>Un maximum ($a < 0$), égal à $4$ en $x = 2$.</details>
5. $f$ admet un extremum en $a$ (intérieur) : que vaut $f'(a)$ ? <details><summary>Réponse</summary>$0$</details>
6. $f'(a) = 0$ implique-t-il un extremum en $a$ ? <details><summary>Réponse</summary>Non : contre-exemple $x^3$ en $0$.</details>
7. Signe de $f'$ si $f$ est décroissante sur $I$ <details><summary>Réponse</summary>$f'(x) \leq 0$ sur $I$</details>
8. $f'$ passe de $-$ à $+$ en $a$ : maximum ou minimum ? <details><summary>Réponse</summary>Minimum local</details>
9. Signe de $3(x - 2)^2$ <details><summary>Réponse</summary>Positif ou nul, nul en $2$.</details>
10. $f(x) - g(x) < 0$ sur $I$ : position de $\mathcal{C}_f$ ? <details><summary>Réponse</summary>En dessous de $\mathcal{C}_g$ sur $I$.</details>
11. Minimum de $x \mapsto x^2 + 2x + 5$ <details><summary>Réponse</summary>$4$ (en $x = -1$)</details>
12. Méthode de Newton : $x_{n+1} = \;?$ <details><summary>Réponse</summary>$x_n - \dfrac{f(x_n)}{f'(x_n)}$</details>

# Fiches méthodes

## Étudier les variations d'une fonction

1. Préciser l'ensemble de définition (un intervalle ou une réunion d'intervalles).
2. Calculer $f'(x)$ et l'écrire sous forme **factorisée** (ou réduire au même dénominateur).
3. Étudier le signe de $f'(x)$ : signe d'un trinôme, tableau de signes, termes toujours positifs ($x^2$, $(x - 1)^2$, $\sqrt{x}$…).
4. Dresser le tableau de variations et calculer les valeurs de $f$ aux bornes et aux changements de sens.

## Déterminer les extremums

1. Chercher les valeurs où $f'$ s'annule **en changeant de signe**.
2. $+$ puis $-$ : maximum local ; $-$ puis $+$ : minimum local.
3. Pour l'extremum **sur un intervalle fermé** $[a\,;b]$, comparer aussi les valeurs aux bornes $f(a)$ et $f(b)$.

## Démontrer une inégalité $f(x) \geq g(x)$

1. Poser $d(x) = f(x) - g(x)$.
2. Étudier les variations de $d$ sur l'intervalle considéré.
3. Montrer que le **minimum** de $d$ est positif ou nul ; conclure $d(x) \geq 0$.

## Résoudre un problème d'optimisation

1. Choisir la variable $x$ et préciser son intervalle de valeurs possibles (contraintes du problème).
2. Exprimer la grandeur à optimiser en fonction de $x$.
3. Étudier les variations de cette fonction et repérer l'extremum cherché.
4. Répondre à la question posée par une phrase, avec les unités.
