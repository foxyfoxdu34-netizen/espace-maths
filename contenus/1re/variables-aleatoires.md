# Cours

## 1. Variable aléatoire réelle

On considère une expérience aléatoire d'univers **fini** $\Omega$, muni d'une probabilité $P$.

**Définition.** Une **variable aléatoire réelle** $X$ est une **fonction** définie sur $\Omega$ et à valeurs réelles : à chaque issue $\omega$, elle associe un nombre $X(\omega)$ (un gain, un nombre de succès, une mesure…).

**Notations.** Pour un réel $a$ :
- $\{X = a\}$ est l'événement formé des issues $\omega$ telles que $X(\omega) = a$ ; sa probabilité se note $P(X = a)$ ;
- $\{X \leq a\}$ est l'événement « $X$ prend une valeur inférieure ou égale à $a$ » ; sa probabilité se note $P(X \leq a)$.

> **Exemple.** On lance un dé équilibré. On perd $1$ € si l'on obtient $1$, $2$ ou $3$ ; on gagne $2$ € avec $4$ ou $5$ ; on gagne $5$ € avec $6$. Le gain $X$ est une variable aléatoire : $X(1) = X(2) = X(3) = -1$, $X(4) = X(5) = 2$, $X(6) = 5$. L'événement $\{X = 2\}$ est $\{4, 5\}$ et $\{X \leq 2\} = \{1, 2, 3, 4, 5\}$.

## 2. Loi de probabilité

**Définition.** Si $X$ prend les valeurs $x_1, x_2, \dots, x_n$, la **loi de probabilité** de $X$ est la donnée des probabilités $p_i = P(X = x_i)$, présentée en tableau. On a toujours $p_1 + p_2 + \dots + p_n = 1$.

> **Exemple.** Pour le jeu précédent :
>
> | $x_i$ | $-1$ | $2$ | $5$ |
> |---|---|---|---|
> | $P(X = x_i)$ | $\dfrac{1}{2}$ | $\dfrac{1}{3}$ | $\dfrac{1}{6}$ |
>
> Alors $P(X \leq 2) = \dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6}$ et $P(X > 0) = \dfrac{1}{3} + \dfrac{1}{6} = \dfrac{1}{2}$.

**Lien avec la statistique.** Si l'on tire au sort un individu dans une population (équiprobabilité), une caractéristique numérique de cet individu est une variable aléatoire, et $P(X = x_i)$ est la **proportion** des individus pour lesquels elle vaut $x_i$.

## 3. Espérance

**Définition.** L'**espérance** de $X$ est

$$E(X) = p_1x_1 + p_2x_2 + \dots + p_nx_n = \sum_{i=1}^{n} p_ix_i.$$

**Interprétation.** $E(X)$ est la **valeur moyenne** de $X$ : si l'on répète l'expérience un grand nombre de fois, la moyenne des valeurs obtenues est proche de $E(X)$. Pour un jeu, $E(X)$ est le **gain moyen** par partie : le jeu est **favorable** au joueur si $E(X) > 0$, **défavorable** si $E(X) < 0$, **équitable** si $E(X) = 0$.

> **Exemple.** $E(X) = \dfrac{1}{2} \times (-1) + \dfrac{1}{3} \times 2 + \dfrac{1}{6} \times 5 = \dfrac{-3 + 4 + 5}{6} = 1$. En moyenne, le joueur gagne $1$ € par partie : le jeu lui est favorable.

## 4. Variance et écart type

**Définition.** La **variance** de $X$ est la moyenne des carrés des écarts à l'espérance, et l'**écart type** est sa racine carrée :

$$V(X) = \sum_{i=1}^{n} p_i\big(x_i - E(X)\big)^2, \qquad \sigma(X) = \sqrt{V(X)}.$$

**Interprétation.** L'écart type mesure la **dispersion** des valeurs de $X$ autour de son espérance ; il s'exprime dans la même unité que $X$. Pour deux jeux de même espérance, celui d'écart type le plus grand est le plus « risqué ».

> **Exemple.** Avec $E(X) = 1$ : $V(X) = \dfrac{1}{2}(-2)^2 + \dfrac{1}{3} \times 1^2 + \dfrac{1}{6} \times 4^2 = 2 + \dfrac{1}{3} + \dfrac{8}{3} = 5$, et $\sigma(X) = \sqrt{5} \approx 2{,}24$ €.

**Propriété (formule de König-Huygens).** $V(X) = E(X^2) - E(X)^2$, où $E(X^2) = \sum p_ix_i^2$.

*Démonstration.* On note $\mu = E(X)$. En développant, $\sum p_i(x_i - \mu)^2 = \sum p_ix_i^2 - 2\mu\sum p_ix_i + \mu^2\sum p_i = E(X^2) - 2\mu \times \mu + \mu^2 \times 1 = E(X^2) - \mu^2$.

> **Exemple.** $E(X^2) = \dfrac{1}{2} \times 1 + \dfrac{1}{3} \times 4 + \dfrac{1}{6} \times 25 = \dfrac{3 + 8 + 25}{6} = 6$, donc $V(X) = 6 - 1^2 = 5$.

## 5. Transformation affine : $aX + b$

**Théorème.** Pour tous réels $a$ et $b$ :

$$E(aX + b) = aE(X) + b, \qquad V(aX + b) = a^2V(X), \qquad \sigma(aX + b) = |a|\,\sigma(X).$$

*Démonstration.* La variable $aX + b$ prend les valeurs $ax_i + b$ avec les probabilités $p_i$.
- $E(aX + b) = \sum p_i(ax_i + b) = a\sum p_ix_i + b\sum p_i = aE(X) + b$.
- $V(aX + b) = \sum p_i\big(ax_i + b - aE(X) - b\big)^2 = \sum p_i\,a^2\big(x_i - E(X)\big)^2 = a^2V(X)$, et $\sigma(aX + b) = \sqrt{a^2V(X)} = |a|\,\sigma(X)$.

> **Exemple.** On double tous les gains du jeu et on ajoute un bonus de $1$ € : $Y = 2X + 1$. Alors $E(Y) = 2 \times 1 + 1 = 3$, $V(Y) = 4 \times 5 = 20$ et $\sigma(Y) = 2\sqrt{5} \approx 4{,}47$. Ajouter une constante **ne change pas** la dispersion.

## 6. Algorithmes et simulation

**Calcul de l'espérance et de la variance** à partir des listes des valeurs et des probabilités :

```python
from math import sqrt

def esperance(valeurs, probas):
    return sum(x * p for x, p in zip(valeurs, probas))

def variance(valeurs, probas):
    m = esperance(valeurs, probas)
    return sum(p * (x - m)**2 for x, p in zip(valeurs, probas))

valeurs = [-1, 2, 5]
probas = [1/2, 1/3, 1/6]
print(esperance(valeurs, probas), sqrt(variance(valeurs, probas)))
# environ 1 et 2.236
```

**Simulation et échantillons.** On simule $X$, puis la **moyenne d'un échantillon** de taille $n$ (n répétitions indépendantes).

```python
from random import randint

def X():
    de = randint(1, 6)
    if de <= 3:
        return -1
    elif de <= 5:
        return 2
    else:
        return 5

def moyenne_echantillon(n):
    s = 0
    for k in range(n):
        s = s + X()
    return s / n

print(moyenne_echantillon(1000))   # proche de E(X) = 1
```

Plus $n$ est grand, plus la moyenne $m$ de l'échantillon est en général proche de $\mu = E(X)$. En simulant $N$ échantillons de taille $n$, on observe que **dans environ $95\,\%$ des cas**, $|m - \mu| \leq \dfrac{2\sigma}{\sqrt{n} }$ :

```python
def proportion(N, n, mu, sigma):
    c = 0
    for j in range(N):
        m = moyenne_echantillon(n)
        if abs(m - mu) <= 2 * sigma / sqrt(n):
            c = c + 1
    return c / N

print(proportion(1000, 100, 1, sqrt(5)))   # environ 0,95
```

# Exercices

### Exercice 1 · ★☆☆☆☆

La loi d'une variable aléatoire $X$ est donnée par :

| $x_i$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $P(X = x_i)$ | $0{,}1$ | $0{,}3$ | $a$ | $0{,}2$ |

1. Déterminer $a$.
2. Calculer $P(X \leq 1)$ et $P(X \geq 2)$.
3. Calculer $E(X)$.

<details><summary>Corrigé</summary>

1. La somme des probabilités vaut $1$ : $0{,}1 + 0{,}3 + a + 0{,}2 = 1$, donc $a = 0{,}4$.
2. $P(X \leq 1) = 0{,}1 + 0{,}3 = 0{,}4$ et $P(X \geq 2) = 1 - 0{,}4 = 0{,}6$.
3. $E(X) = 0 \times 0{,}1 + 1 \times 0{,}3 + 2 \times 0{,}4 + 3 \times 0{,}2 = 0{,}3 + 0{,}8 + 0{,}6 = 1{,}7$.

</details>

### Exercice 2 · ★★☆☆☆

Calculer la variance et l'écart type de la variable $X$ de l'exercice 1, d'abord avec la définition, puis avec la formule de König-Huygens.

<details><summary>Corrigé</summary>

Avec $E(X) = 1{,}7$ :
$V(X) = 0{,}1 \times (-1{,}7)^2 + 0{,}3 \times (-0{,}7)^2 + 0{,}4 \times 0{,}3^2 + 0{,}2 \times 1{,}3^2 = 0{,}289 + 0{,}147 + 0{,}036 + 0{,}338 = 0{,}81$.

König-Huygens : $E(X^2) = 0{,}3 \times 1 + 0{,}4 \times 4 + 0{,}2 \times 9 = 0{,}3 + 1{,}6 + 1{,}8 = 3{,}7$, et $V(X) = 3{,}7 - 1{,}7^2 = 3{,}7 - 2{,}89 = 0{,}81$.

Donc $\sigma(X) = \sqrt{0{,}81} = 0{,}9$.

</details>

### Exercice 3 · ★★☆☆☆

Une urne contient $3$ boules rouges et $2$ boules bleues. On tire successivement deux boules **avec remise**. $X$ est le nombre de boules rouges obtenues.

1. Déterminer la loi de $X$.
2. Calculer $E(X)$ et $\sigma(X)$.

<details><summary>Corrigé</summary>

1. Les deux tirages sont indépendants, $P(R) = 0{,}6$ et $P(B) = 0{,}4$.
   - $P(X = 0) = P(BB) = 0{,}4^2 = 0{,}16$ ;
   - $P(X = 1) = P(RB) + P(BR) = 2 \times 0{,}6 \times 0{,}4 = 0{,}48$ ;
   - $P(X = 2) = P(RR) = 0{,}6^2 = 0{,}36$. (Vérification : $0{,}16 + 0{,}48 + 0{,}36 = 1$.)
2. $E(X) = 0{,}48 + 2 \times 0{,}36 = 1{,}2$. $E(X^2) = 0{,}48 + 4 \times 0{,}36 = 1{,}92$, donc $V(X) = 1{,}92 - 1{,}44 = 0{,}48$ et $\sigma(X) = \sqrt{0{,}48} \approx 0{,}69$.

</details>

### Exercice 4 · ★★★☆☆

Pour jouer, on paie une mise de $m$ euros, puis on lance deux pièces équilibrées. Avec deux « Pile », on reçoit $10$ € ; avec un seul « Pile », on reçoit $2$ € ; sinon on ne reçoit rien. On note $G$ la somme reçue et $X = G - m$ le gain algébrique.

1. Déterminer la loi de $G$ et calculer $E(G)$.
2. En déduire $E(X)$ en fonction de $m$. Quelle mise rend le jeu équitable ?
3. La mise est de $4$ €. Le jeu est-il favorable au joueur ?

<details><summary>Corrigé</summary>

1. $P(G = 10) = \dfrac{1}{4}$, $P(G = 2) = \dfrac{1}{2}$ (issues $PF$ et $FP$), $P(G = 0) = \dfrac{1}{4}$. Donc $E(G) = \dfrac{10}{4} + \dfrac{2}{2} + 0 = 3{,}5$.
2. Par linéarité, $E(X) = E(G) - m = 3{,}5 - m$. Le jeu est équitable si $E(X) = 0$, soit pour une mise de $3{,}50$ €.
3. $E(X) = 3{,}5 - 4 = -0{,}5 < 0$ : le jeu est défavorable, le joueur perd en moyenne $0{,}50$ € par partie.

</details>

### Exercice 5 · ★★★☆☆

La température $X$ (en °C) à midi dans une ville, en juin, est modélisée par une variable aléatoire d'espérance $15$ et d'écart type $4$. La température en degrés Fahrenheit est $F = 1{,}8X + 32$.

1. Calculer $E(F)$, $V(F)$ et $\sigma(F)$.
2. On note $Y = X - 15$. Que valent $E(Y)$ et $\sigma(Y)$ ?

<details><summary>Corrigé</summary>

1. $E(F) = 1{,}8 \times 15 + 32 = 59$ °F. $V(X) = 16$, donc $V(F) = 1{,}8^2 \times 16 = 3{,}24 \times 16 = 51{,}84$ et $\sigma(F) = 1{,}8 \times 4 = 7{,}2$ °F.
2. $E(Y) = 15 - 15 = 0$ et $\sigma(Y) = |1| \times 4 = 4$ : la variable est **centrée**, sa dispersion est inchangée.

</details>

### Exercice 6 · ★★★★☆

On lance deux dés équilibrés et on note $X$ le **plus grand** des deux résultats.

1. Montrer que $P(X \leq k) = \dfrac{k^2}{36}$ pour $k \in \{1, \dots, 6\}$, puis que $P(X = k) = \dfrac{2k - 1}{36}$.
2. Calculer $E(X)$.
3. Écrire une fonction Python `moyenne_max(n)` qui simule $n$ lancers des deux dés et renvoie la moyenne des valeurs de $X$ obtenues.

<details><summary>Corrigé</summary>

1. $X \leq k$ signifie que les deux dés donnent un résultat entre $1$ et $k$ : $k \times k$ couples sur $36$, donc $P(X \leq k) = \dfrac{k^2}{36}$. Puis $P(X = k) = P(X \leq k) - P(X \leq k - 1) = \dfrac{k^2 - (k - 1)^2}{36} = \dfrac{2k - 1}{36}$.

   | $k$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
   |---|---|---|---|---|---|---|
   | $P(X = k)$ | $\dfrac{1}{36}$ | $\dfrac{3}{36}$ | $\dfrac{5}{36}$ | $\dfrac{7}{36}$ | $\dfrac{9}{36}$ | $\dfrac{11}{36}$ |

2. $E(X) = \dfrac{1 + 6 + 15 + 28 + 45 + 66}{36} = \dfrac{161}{36} \approx 4{,}47$.
3. 

   ```python
   from random import randint

   def moyenne_max(n):
       s = 0
       for k in range(n):
           s = s + max(randint(1, 6), randint(1, 6))
       return s / n

   print(moyenne_max(100000))   # environ 4,47
   ```

</details>

### Exercice 7 · ★★★★★

Soit $X$ une variable aléatoire d'espérance $\mu$ et de variance $V$. Pour tout réel $x$, on pose $f(x) = E\big((X - x)^2\big)$.

1. Montrer que $f(x) = x^2 - 2\mu x + E(X^2)$.
2. En déduire que $f$ admet un minimum, atteint en $x = \mu$, et que ce minimum vaut $V(X)$.
3. Application : avec la variable $X$ de l'exercice 1, écrire $f(x)$ et vérifier le résultat.

<details><summary>Corrigé</summary>

1. $f(x) = \sum p_i(x_i - x)^2 = \sum p_ix_i^2 - 2x\sum p_ix_i + x^2\sum p_i = E(X^2) - 2\mu x + x^2$.
2. $f$ est une fonction polynôme du second degré de coefficient $1 > 0$ : elle admet un minimum en $x = -\dfrac{-2\mu}{2} = \mu$, qui vaut $f(\mu) = \mu^2 - 2\mu^2 + E(X^2) = E(X^2) - \mu^2 = V(X)$.
   Ainsi, l'espérance est le nombre dont $X$ est « le plus proche en moyenne quadratique ».
3. $\mu = 1{,}7$ et $E(X^2) = 3{,}7$ : $f(x) = x^2 - 3{,}4x + 3{,}7$. Minimum en $1{,}7$ : $f(1{,}7) = 2{,}89 - 5{,}78 + 3{,}7 = 0{,}81 = V(X)$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $X$ prend les valeurs $0$ et $10$ avec probabilité $0{,}5$ chacune : $E(X)$ ? <details><summary>Réponse</summary>$5$</details>
2. $P(X = 1) = 0{,}2$, $P(X = 2) = 0{,}5$, $P(X = 3) = p$ : $p$ ? <details><summary>Réponse</summary>$0{,}3$</details>
3. Avec la loi précédente, $P(X \leq 2)$ ? <details><summary>Réponse</summary>$0{,}7$</details>
4. $E(X) = 3$ : $E(2X - 5)$ ? <details><summary>Réponse</summary>$1$</details>
5. $V(X) = 4$ : $V(3X + 1)$ ? <details><summary>Réponse</summary>$36$</details>
6. $\sigma(X) = 2$ : $\sigma(-X + 7)$ ? <details><summary>Réponse</summary>$2$</details>
7. $V(X) = 9$ : $\sigma(X)$ ? <details><summary>Réponse</summary>$3$</details>
8. $E(X^2) = 10$ et $E(X) = 3$ : $V(X)$ ? <details><summary>Réponse</summary>$1$</details>
9. Gain moyen nul : comment qualifie-t-on le jeu ? <details><summary>Réponse</summary>Équitable.</details>
10. Une variable constante égale à $4$ : espérance et variance ? <details><summary>Réponse</summary>$4$ et $0$</details>
11. On lance un dé équilibré, $X$ est le résultat : $E(X)$ ? <details><summary>Réponse</summary>$3{,}5$</details>
12. Écrire avec $X$ l'événement « le gain est au moins de $2$ € » <details><summary>Réponse</summary>$\{X \geq 2\}$</details>

# Fiches méthodes

## Déterminer la loi d'une variable aléatoire

1. Décrire l'expérience (arbre, tableau à double entrée ou liste des issues) et ses probabilités.
2. Lister toutes les **valeurs possibles** de $X$.
3. Pour chaque valeur $x_i$, regrouper les issues qui la donnent et calculer $P(X = x_i)$.
4. Présenter un tableau et **vérifier** que la somme des probabilités vaut $1$.

## Calculer espérance, variance et écart type

1. $E(X) = \sum p_ix_i$ (multiplier chaque valeur par sa probabilité, puis additionner).
2. Calculer $E(X^2) = \sum p_ix_i^2$.
3. $V(X) = E(X^2) - E(X)^2$ (König-Huygens), ou directement $\sum p_i(x_i - E(X))^2$.
4. $\sigma(X) = \sqrt{V(X)}$, dans l'unité de $X$. Une variance est toujours positive : un résultat négatif signale une erreur.

## Rendre un jeu équitable

1. Définir le gain **algébrique** $X$ (somme reçue moins mise), éventuellement en fonction d'un paramètre $m$.
2. Calculer $E(X)$ en fonction de $m$ (la linéarité $E(G - m) = E(G) - m$ simplifie le calcul).
3. Résoudre $E(X) = 0$ ; si $E(X) > 0$, le jeu est favorable au joueur, si $E(X) < 0$ il lui est défavorable.

## Utiliser une transformation affine

1. Reconnaître que $Y = aX + b$ (changement d'unité, prime fixe, coefficient multiplicateur…).
2. $E(Y) = aE(X) + b$.
3. $V(Y) = a^2V(X)$ et $\sigma(Y) = |a|\,\sigma(X)$ : la constante $b$ disparaît.
