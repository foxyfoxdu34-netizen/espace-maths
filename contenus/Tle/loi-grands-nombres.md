# Cours

## 1. L'écart type, unité naturelle de dispersion

Soit $X$ une variable aléatoire d'espérance $\mu$ et de variance $V$, d'écart type $\sigma = \sqrt{V}$. Il est **normal** d'observer des écarts entre $X$ et $\mu$ de l'ordre de $\sigma$. En revanche, des écarts de **plusieurs** $\sigma$ deviennent improbables : c'est ce que quantifie l'inégalité suivante.

## 2. Inégalité de Bienaymé-Tchebychev

**Théorème.** Pour tout réel $\delta > 0$ :

$$P\big(|X - \mu| \geq \delta\big) \leq \frac{V(X)}{\delta^2}$$

**Forme équivalente** (événement contraire) : $P\big(|X - \mu| < \delta\big) \geq 1 - \dfrac{V(X)}{\delta^2}$, c'est-à-dire $P(\mu - \delta < X < \mu + \delta) \geq 1 - \dfrac{V}{\delta^2}$.

**Avec $\delta = k\sigma$** : $P\big(|X - \mu| \geq k\sigma\big) \leq \dfrac{1}{k^2}$. Un écart d'au moins $2\sigma$ a une probabilité au plus $\frac{1}{4}$ ; d'au moins $3\sigma$, au plus $\frac{1}{9}$.

> **Exemple.** $X \sim \mathcal{B}(100\,;0{,}5)$ : $\mu = 50$, $V = 25$. Alors $P\big(|X - 50| \geq 10\big) \leq \dfrac{25}{100} = 0{,}25$.
> La valeur exacte (calculatrice) est environ $0{,}057$ : l'inégalité est **universelle** (valable pour toute loi) mais **peu précise**.

## 3. Inégalité de concentration

Soit $(X_1, \dots, X_n)$ un échantillon d'une loi d'espérance $\mu$ et de variance $V$, et $M_n = \dfrac{X_1 + \dots + X_n}{n}$. On sait que $E(M_n) = \mu$ et $V(M_n) = \dfrac{V}{n}$.

**Théorème.** Pour tout réel $\delta > 0$ :

$$P\big(|M_n - \mu| \geq \delta\big) \leq \frac{V}{n\,\delta^2}$$

*Démonstration.* On applique l'inégalité de Bienaymé-Tchebychev à $M_n$, dont la variance vaut $\dfrac{V}{n}$.

## 4. Loi (faible) des grands nombres

**Théorème.** Pour tout réel $\delta > 0$ : $\displaystyle\lim_{n \to +\infty} P\big(|M_n - \mu| \geq \delta\big) = 0$.

*Démonstration.* $0 \leq P\big(|M_n - \mu| \geq \delta\big) \leq \dfrac{V}{n\delta^2}$ et $\dfrac{V}{n\delta^2} \to 0$ : on conclut par le théorème des gendarmes.

**Interprétation.** Plus l'échantillon est grand, plus la moyenne observée a de chances d'être proche de l'espérance. Pour une variable de Bernoulli de paramètre $p$, $M_n$ est la **fréquence** de succès : la fréquence observée se rapproche de la probabilité $p$. C'est ce qui justifie l'échantillonnage et les simulations.

## 5. Choisir une taille d'échantillon

> **Exemple.** On lance $n$ fois une pièce équilibrée ; $F_n$ est la fréquence de Pile ($\mu = 0{,}5$, $V = 0{,}25$). Pour quelles valeurs de $n$ a-t-on $P\big(|F_n - 0{,}5| \geq 0{,}05\big) \leq 0{,}05$ ?
> Il **suffit** que $\dfrac{0{,}25}{n \times 0{,}05^2} \leq 0{,}05$, soit $n \geq \dfrac{0{,}25}{0{,}0025 \times 0{,}05} = 2000$.

C'est une **condition suffisante** : un nombre plus petit de lancers convient peut-être déjà, mais l'inégalité ne permet pas de l'affirmer.

```python
from random import random

def frequence_pile(n):
    return sum(1 for _ in range(n) if random() < 0.5) / n

# proportion d'échantillons de taille 2000 qui s'écartent d'au moins 0,05
N = 1000
print(sum(1 for _ in range(N) if abs(frequence_pile(2000) - 0.5) >= 0.05) / N)
```

# Exercices

### Exercice 1 · ★☆☆☆☆

$X$ est une variable aléatoire d'espérance $10$ et de variance $4$.

1. Majorer $P\big(|X - 10| \geq 5\big)$.
2. En déduire une minoration de $P(5 < X < 15)$.

<details><summary>Corrigé</summary>

1. $P\big(|X - 10| \geq 5\big) \leq \dfrac{4}{25} = 0{,}16$.
2. $P(5 < X < 15) = P\big(|X - 10| < 5\big) \geq 1 - 0{,}16 = 0{,}84$.

</details>

### Exercice 2 · ★★☆☆☆

$X$ suit la loi binomiale $\mathcal{B}(200\,;0{,}4)$.

1. Calculer $E(X)$ et $V(X)$.
2. Montrer que $P(60 < X < 100) \geq 0{,}88$.

<details><summary>Corrigé</summary>

1. $E(X) = 80$ et $V(X) = 200 \times 0{,}4 \times 0{,}6 = 48$.
2. $P(60 < X < 100) = P\big(|X - 80| < 20\big) \geq 1 - \dfrac{48}{20^2} = 1 - 0{,}12 = 0{,}88$.

</details>

### Exercice 3 · ★★☆☆☆

$X$ a pour espérance $50$ et pour écart type $4$. Déterminer un réel $\delta$ tel que $P\big(|X - 50| \geq \delta\big) \leq 0{,}04$, et en déduire un intervalle contenant $X$ avec une probabilité d'au moins $0{,}96$.

<details><summary>Corrigé</summary>

Il suffit que $\dfrac{16}{\delta^2} \leq 0{,}04$, soit $\delta^2 \geq 400$ : $\delta = 20$ convient. Alors $P(30 < X < 70) \geq 0{,}96$.

</details>

### Exercice 4 · ★★★☆☆

On lance $1000$ fois un dé équilibré. $F$ est la fréquence d'apparition du $6$.

1. Calculer l'espérance et la variance de $F$.
2. Majorer la probabilité que $F$ s'écarte de $\frac{1}{6}$ d'au moins $0{,}05$.

<details><summary>Corrigé</summary>

1. $F = M_{1000}$ pour un échantillon de la loi de Bernoulli de paramètre $\frac{1}{6}$ : $E(F) = \dfrac{1}{6}$ et $V(F) = \dfrac{1}{1000} \times \dfrac{1}{6} \times \dfrac{5}{6} = \dfrac{5}{36\,000}$.
2. $P\left(\left|F - \frac{1}{6}\right| \geq 0{,}05\right) \leq \dfrac{5/36}{1000 \times 0{,}05^2} \approx 0{,}056$.

</details>

### Exercice 5 · ★★★★☆

*Sondage.* On veut estimer la proportion $p$ (inconnue) d'électeurs favorables à un projet en interrogeant $n$ personnes au hasard ; $F_n$ est la fréquence de réponses favorables.

1. Montrer que pour tout $p \in [0\,;1]$, $p(1 - p) \leq \dfrac{1}{4}$.
2. Déterminer une taille $n$ qui garantit $P\big(|F_n - p| \geq 0{,}03\big) \leq 0{,}05$, quelle que soit la valeur de $p$.

<details><summary>Corrigé</summary>

1. $\dfrac{1}{4} - p(1 - p) = p^2 - p + \dfrac{1}{4} = \left(p - \dfrac{1}{2}\right)^2 \geq 0$.
2. Par l'inégalité de concentration, $P\big(|F_n - p| \geq 0{,}03\big) \leq \dfrac{p(1 - p)}{n \times 0{,}03^2} \leq \dfrac{1}{4n \times 0{,}0009}$.

   Il suffit que $\dfrac{1}{0{,}0036\,n} \leq 0{,}05$, soit $n \geq \dfrac{1}{0{,}00018} \approx 5555{,}6$. On interroge $n = 5556$ personnes.

</details>

### Exercice 6 · ★★★★★

1. $X$ prend les valeurs $-1$, $0$, $1$ avec les probabilités $\frac{1}{8}$, $\frac{3}{4}$, $\frac{1}{8}$. Calculer $E(X)$ et $V(X)$, puis comparer $P\big(|X| \geq 1\big)$ à la borne de Bienaymé-Tchebychev pour $\delta = 1$. Que peut-on dire de cette inégalité ?
2. $S$ suit $\mathcal{B}(100\,;0{,}5)$. Écrire une fonction Python qui calcule $P\big(|S - 50| \geq \delta\big)$, puis comparer pour $\delta = 10$ la valeur obtenue (environ $0{,}057$) à la borne de Bienaymé-Tchebychev.

<details><summary>Corrigé</summary>

1. $E(X) = -\frac{1}{8} + \frac{1}{8} = 0$ et $V(X) = E(X^2) = \frac{1}{8} + \frac{1}{8} = \frac{1}{4}$. $P\big(|X| \geq 1\big) = \frac{1}{4}$ et la borne vaut $\dfrac{1/4}{1^2} = \dfrac{1}{4}$ : il y a **égalité**. L'inégalité ne peut donc pas être améliorée en général, même si elle est grossière pour beaucoup de lois.
2. Par exemple :

   ```python
   from math import comb

   def proba_ecart(n, p, delta):
       m = n * p
       return sum(comb(n, k) * p**k * (1 - p)**(n - k)
                  for k in range(n + 1) if abs(k - m) >= delta)

   print(proba_ecart(100, 0.5, 10))   # environ 0,057
   ```

   La borne vaut $\dfrac{25}{100} = 0{,}25$, plus de quatre fois la valeur exacte.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $V(X) = 4$ : majorer $P\big(|X - \mu| \geq 4\big)$. <details><summary>Réponse</summary>$\dfrac{4}{16} = 0{,}25$</details>
2. $V(X) = 9$ : majorer $P\big(|X - \mu| \geq 10\big)$. <details><summary>Réponse</summary>$0{,}09$</details>
3. Majoration de $P\big(|X - \mu| \geq 2\sigma\big)$ ? <details><summary>Réponse</summary>$\dfrac{1}{4}$</details>
4. Majoration de $P\big(|X - \mu| \geq 3\sigma\big)$ ? <details><summary>Réponse</summary>$\dfrac{1}{9}$</details>
5. $P\big(|X - \mu| \geq \delta\big) \leq 0{,}2$ : minorer $P\big(|X - \mu| < \delta\big)$. <details><summary>Réponse</summary>$0{,}8$</details>
6. $X \sim \mathcal{B}(100\,;0{,}2)$ : variance ? <details><summary>Réponse</summary>$16$</details>
7. $V = 1$, $n = 100$, $\delta = 0{,}5$ : borne de concentration ? <details><summary>Réponse</summary>$\dfrac{1}{100 \times 0{,}25} = 0{,}04$</details>
8. $E(M_n)$ pour un échantillon d'espérance $\mu$ ? <details><summary>Réponse</summary>$\mu$</details>
9. $V(M_n)$ pour un échantillon de variance $V$ ? <details><summary>Réponse</summary>$\dfrac{V}{n}$</details>
10. Limite de $P\big(|M_n - \mu| \geq \delta\big)$ quand $n \to +\infty$ ? <details><summary>Réponse</summary>$0$</details>
11. Valeur maximale de $p(1 - p)$ sur $[0\,;1]$ ? <details><summary>Réponse</summary>$\dfrac{1}{4}$, atteinte en $p = \dfrac{1}{2}$</details>
12. $\dfrac{V}{n\delta^2} \leq \alpha$ : condition sur $n$ ? <details><summary>Réponse</summary>$n \geq \dfrac{V}{\alpha\,\delta^2}$</details>

# Fiches méthodes

## Appliquer l'inégalité de Bienaymé-Tchebychev

1. Calculer $\mu = E(X)$ et $V(X)$ (pour une binomiale : $np$ et $np(1 - p)$).
2. Repérer l'écart $\delta$ : un intervalle $]\mu - \delta\,;\mu + \delta[$ est **centré en $\mu$**. Si l'intervalle n'est pas centré, se ramener à un intervalle centré qu'il contient.
3. Majorer $P\big(|X - \mu| \geq \delta\big)$ par $\dfrac{V}{\delta^2}$, ou minorer la probabilité contraire par $1 - \dfrac{V}{\delta^2}$.

## Déterminer une taille d'échantillon

On veut $P\big(|M_n - \mu| \geq \delta\big) \leq \alpha$ (précision $\delta$, risque $\alpha$).

1. Écrire l'inégalité de concentration : $P\big(|M_n - \mu| \geq \delta\big) \leq \dfrac{V}{n\delta^2}$.
2. Il **suffit** que $\dfrac{V}{n\delta^2} \leq \alpha$, c'est-à-dire $n \geq \dfrac{V}{\alpha\,\delta^2}$.
3. Prendre le plus petit entier qui convient. Si $V = p(1 - p)$ avec $p$ inconnu, majorer par $\frac{1}{4}$.

## Rédiger avec la loi des grands nombres

« Les variables $X_1, \dots, X_n$ forment un échantillon de la loi de $X$ (épreuves identiques et indépendantes). D'après la loi des grands nombres, pour tout $\delta > 0$, $P\big(|M_n - \mu| \geq \delta\big)$ tend vers $0$ : pour $n$ grand, la moyenne observée est proche de $\mu$ avec une forte probabilité. »
