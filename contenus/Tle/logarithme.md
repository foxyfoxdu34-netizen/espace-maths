# Cours

## 1. Définition

La fonction exponentielle est continue et strictement croissante de $\mathbb{R}$ dans $]0\,;+\infty[$. Pour tout réel $a > 0$, l'équation $\mathrm{e}^x = a$ a donc une unique solution, notée $\ln(a)$.

**Définition.** La fonction **logarithme népérien**, notée $\ln$, est définie sur $]0\,;+\infty[$ par : $\;y = \ln(x) \iff x = \mathrm{e}^y$.

**Conséquences immédiates :**
- $\ln(1) = 0$, $\quad \ln(\mathrm{e}) = 1$ ;
- pour tout $x > 0$, $\mathrm{e}^{\ln x} = x$ ; pour tout réel $x$, $\ln(\mathrm{e}^x) = x$.

Les courbes de $\exp$ et de $\ln$ sont **symétriques** par rapport à la droite $y = x$.

> **Exemple.** $\mathrm{e}^x = 5 \iff x = \ln 5 \approx 1{,}609$. Et $\ln x = 2 \iff x = \mathrm{e}^2 \approx 7{,}389$.

## 2. Propriétés algébriques

Pour tous réels $a > 0$, $b > 0$ et tout entier $n$ :

$$\ln(ab) = \ln a + \ln b \qquad \ln\left(\frac{1}{a}\right) = -\ln a \qquad \ln\left(\frac{a}{b}\right) = \ln a - \ln b$$

$$\ln(a^n) = n\ln a \qquad \ln(\sqrt{a}) = \frac{1}{2}\ln a$$

> **Exemple.** $\ln 12 = \ln(4 \times 3) = 2\ln 2 + \ln 3$. Et $\ln\left(\dfrac{\mathrm{e}^3}{2}\right) = 3 - \ln 2$.

## 3. Équations et inéquations

$\ln$ est strictement croissante sur $]0\,;+\infty[$, donc pour $a > 0$ et $b > 0$ :

$$\ln a = \ln b \iff a = b \qquad\qquad \ln a < \ln b \iff a < b$$

Signe : $\ln x < 0 \iff 0 < x < 1$ ; $\quad \ln x > 0 \iff x > 1$.

> **Exemple.** Résoudre $\ln(2x - 1) \leq \ln(x + 3)$. Conditions : $2x - 1 > 0$ et $x + 3 > 0$, soit $x > \dfrac{1}{2}$. Alors $2x - 1 \leq x + 3 \iff x \leq 4$. Solutions : $\left]\dfrac{1}{2}\,;4\right]$.

> **Exemple.** Trouver le plus petit entier $n$ tel que $0{,}8^n < 0{,}01$ : $n\ln(0{,}8) < \ln(0{,}01) \iff n > \dfrac{\ln(0{,}01)}{\ln(0{,}8)} \approx 20{,}6$ (on change le sens car $\ln(0{,}8) < 0$). Donc $n = 21$.

## 4. Dérivée et variations

**Théorème.** $\ln$ est dérivable sur $]0\,;+\infty[$ et $\;(\ln x)' = \dfrac{1}{x}$.

*Démonstration (dérivabilité admise).* Pour $x > 0$, $\mathrm{e}^{\ln x} = x$. En dérivant les deux membres : $(\ln x)' \times \mathrm{e}^{\ln x} = 1$, soit $(\ln x)' \times x = 1$.

Comme $\dfrac{1}{x} > 0$, **$\ln$ est strictement croissante** sur $]0\,;+\infty[$. Et $(\ln x)'' = -\dfrac{1}{x^2} < 0$ : $\ln$ est **concave**.

**Composée.** Si $u > 0$ est dérivable : $\;(\ln u)' = \dfrac{u'}{u}$.

> **Exemple.** $f(x) = \ln(x^2 + 1)$ : $f'(x) = \dfrac{2x}{x^2 + 1}$.

## 5. Limites

$$\lim_{x \to +\infty} \ln x = +\infty \qquad \lim_{x \to 0^+} \ln x = -\infty$$

La droite $x = 0$ est asymptote verticale.

**Croissances comparées.** Pour tout entier $n \geq 1$ :

$$\lim_{x \to +\infty} \frac{\ln x}{x^n} = 0 \qquad \lim_{x \to 0^+} x^n \ln x = 0$$

« Les puissances l'emportent sur le logarithme. » Également : $\lim\limits_{x \to 0} \dfrac{\ln(1 + x)}{x} = 1$ (nombre dérivé de $\ln$ en $1$).

*Démonstration de $\lim\limits_{x \to 0^+} x\ln x = 0$.* On pose $X = \ln x$, donc $x = \mathrm{e}^X$ et $X \to -\infty$ quand $x \to 0^+$. Alors $x \ln x = X\mathrm{e}^X \to 0$ par croissance comparée de l'exponentielle.

> **Exemple.** $\lim\limits_{x \to +\infty} (x - \ln x) = \lim\limits_{x \to +\infty} x\left(1 - \dfrac{\ln x}{x}\right) = +\infty$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Exprimer en fonction de $\ln 2$ et $\ln 3$ :

- a) $\ln 18$
- b) $\ln\left(\dfrac{8}{9}\right)$
- c) $\ln\sqrt{6}$

<details><summary>Corrigé</summary>

a) $\ln 18 = \ln(2 \times 3^2) = \ln 2 + 2\ln 3$.

b) $\ln\left(\dfrac{2^3}{3^2}\right) = 3\ln 2 - 2\ln 3$.

c) $\dfrac{1}{2}\ln 6 = \dfrac{1}{2}(\ln 2 + \ln 3)$.

</details>

### Exercice 2 · ★★☆☆☆

Résoudre dans $\mathbb{R}$ :

- a) $\mathrm{e}^{2x - 1} = 3$
- b) $\ln(x + 2) = 1$
- c) $\mathrm{e}^{x} > 7$
- d) $\ln(3 - x) \geq 0$

<details><summary>Corrigé</summary>

a) $2x - 1 = \ln 3 \iff x = \dfrac{1 + \ln 3}{2}$.

b) Condition $x > -2$. $x + 2 = \mathrm{e} \iff x = \mathrm{e} - 2$ (qui vérifie la condition).

c) $x > \ln 7$.

d) Condition $x < 3$. $\ln(3 - x) \geq 0 \iff 3 - x \geq 1 \iff x \leq 2$. Solutions : $]-\infty\,;2]$.

</details>

### Exercice 3 · ★★☆☆☆

Calculer la dérivée de chaque fonction sur l'intervalle indiqué.

- a) $f(x) = x\ln x$ sur $]0\,;+\infty[$
- b) $g(x) = \ln(3x + 1)$ sur $\left]-\frac{1}{3}\,;+\infty\right[$
- c) $h(x) = \dfrac{\ln x}{x}$ sur $]0\,;+\infty[$

<details><summary>Corrigé</summary>

a) $f'(x) = \ln x + x \times \dfrac{1}{x} = \ln x + 1$.

b) $g'(x) = \dfrac{3}{3x + 1}$.

c) $h'(x) = \dfrac{\frac{1}{x} \times x - \ln x}{x^2} = \dfrac{1 - \ln x}{x^2}$.

</details>

### Exercice 4 · ★★★☆☆

Un capital de 5 000 € est placé à 3 % par an (intérêts composés). Au bout de combien d'années aura-t-il doublé ?

<details><summary>Corrigé</summary>

Après $n$ années, le capital vaut $5000 \times 1{,}03^n$. On cherche $n$ tel que $1{,}03^n \geq 2 \iff n\ln(1{,}03) \geq \ln 2 \iff n \geq \dfrac{\ln 2}{\ln(1{,}03)} \approx 23{,}4$ (ici $\ln(1{,}03) > 0$, le sens ne change pas). Il faut **24 ans**.

</details>

### Exercice 5 · ★★★★☆

Soit $h(x) = \dfrac{\ln x}{x}$ sur $]0\,;+\infty[$.

1. Déterminer les limites de $h$ en $0$ et en $+\infty$.
2. Étudier les variations de $h$ (utiliser l'exercice 3).
3. En déduire que pour tout $x > 0$, $\ln x \leq \dfrac{x}{\mathrm{e}}$.

<details><summary>Corrigé</summary>

1. En $0^+$ : $\ln x \to -\infty$ et $\dfrac{1}{x} \to +\infty$, donc $h(x) \to -\infty$. En $+\infty$ : $0$ par croissance comparée.
2. $h'(x) = \dfrac{1 - \ln x}{x^2}$ a le signe de $1 - \ln x$, positif si $x < \mathrm{e}$, négatif si $x > \mathrm{e}$. $h$ est croissante sur $]0\,;\mathrm{e}]$, décroissante sur $[\mathrm{e}\,;+\infty[$, avec un maximum $h(\mathrm{e}) = \dfrac{1}{\mathrm{e}}$.
3. Pour tout $x > 0$, $h(x) \leq \dfrac{1}{\mathrm{e}}$, soit $\dfrac{\ln x}{x} \leq \dfrac{1}{\mathrm{e}}$, et en multipliant par $x > 0$ : $\ln x \leq \dfrac{x}{\mathrm{e}}$.

</details>

### Exercice 6 · ★★★★★

Soit $f(x) = x - 1 - \ln x$ sur $]0\,;+\infty[$.

1. Étudier les variations de $f$ et en déduire que pour tout $x > 0$, $\ln x \leq x - 1$.
2. Interpréter graphiquement ce résultat à l'aide de la concavité de $\ln$.
3. En appliquant l'inégalité à $x = \dfrac{k+1}{k}$, montrer que pour tout entier $k \geq 1$ : $\ln(k + 1) - \ln k \leq \dfrac{1}{k}$.
4. En déduire que $1 + \dfrac{1}{2} + \dots + \dfrac{1}{n} \geq \ln(n + 1)$, puis la limite de cette somme quand $n \to +\infty$.

<details><summary>Corrigé</summary>

1. $f'(x) = 1 - \dfrac{1}{x} = \dfrac{x - 1}{x}$ : négative sur $]0\,;1]$, positive sur $[1\,;+\infty[$. Minimum $f(1) = 0$, donc $f(x) \geq 0$, soit $\ln x \leq x - 1$.
2. $y = x - 1$ est la tangente à la courbe de $\ln$ en $1$. Comme $\ln$ est concave, sa courbe est en dessous de ses tangentes.
3. $\ln\left(\dfrac{k + 1}{k}\right) \leq \dfrac{k + 1}{k} - 1 = \dfrac{1}{k}$, et $\ln\left(\dfrac{k + 1}{k}\right) = \ln(k + 1) - \ln k$.
4. On somme pour $k$ de $1$ à $n$ : les termes se télescopent, $\ln(n + 1) - \ln 1 \leq 1 + \dfrac{1}{2} + \dots + \dfrac{1}{n}$. Comme $\lim \ln(n + 1) = +\infty$, par comparaison la somme tend vers $+\infty$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $\ln 1$ <details><summary>Réponse</summary>$0$</details>
2. $\ln \mathrm{e}^5$ <details><summary>Réponse</summary>$5$</details>
3. $\mathrm{e}^{\ln 7}$ <details><summary>Réponse</summary>$7$</details>
4. $\ln 8 = ? \times \ln 2$ <details><summary>Réponse</summary>$3$</details>
5. $\ln\left(\dfrac{1}{\mathrm{e}}\right)$ <details><summary>Réponse</summary>$-1$</details>
6. Signe de $\ln 0{,}3$ <details><summary>Réponse</summary>Négatif (car $0{,}3 < 1$)</details>
7. Solution de $\mathrm{e}^x = 10$ <details><summary>Réponse</summary>$x = \ln 10$</details>
8. Solution de $\ln x = -1$ <details><summary>Réponse</summary>$x = \mathrm{e}^{-1} = \frac{1}{\mathrm{e}}$</details>
9. Dérivée de $\ln(5x)$ <details><summary>Réponse</summary>$\dfrac{5}{5x} = \dfrac{1}{x}$</details>
10. Dérivée de $\ln(x^2 + 4)$ <details><summary>Réponse</summary>$\dfrac{2x}{x^2 + 4}$</details>
11. $\lim\limits_{x \to +\infty} \dfrac{\ln x}{x}$ <details><summary>Réponse</summary>$0$</details>
12. $\lim\limits_{x \to 0^+} x\ln x$ <details><summary>Réponse</summary>$0$</details>
13. $\ln 2 + \ln 5$ <details><summary>Réponse</summary>$\ln 10$</details>
14. Ensemble de définition de $\ln(x - 4)$ <details><summary>Réponse</summary>$]4\,;+\infty[$</details>

# Fiches méthodes

## Résoudre une équation ou une inéquation avec $\ln$

1. **Écrire les conditions d'existence** : tout ce qui est dans un $\ln$ doit être strictement positif.
2. Se ramener à $\ln A = \ln B$ (ou $<$) en utilisant les propriétés algébriques.
3. Utiliser la stricte croissance : $\ln A < \ln B \iff A < B$.
4. **Croiser** avec les conditions d'existence avant de conclure.

## Résoudre $a^n > b$ ou $a^n < b$ (seuils)

1. Appliquer $\ln$ (strictement croissante) aux deux membres : $n\ln a > \ln b$.
2. Diviser par $\ln a$ en faisant attention à son **signe** : si $0 < a < 1$, $\ln a < 0$ et **le sens de l'inégalité change**.
3. Conclure avec le **plus petit entier** qui convient.

## Étudier une fonction avec $\ln$

- Domaine : $]0\,;+\infty[$ pour $\ln x$, ou $u(x) > 0$ pour $\ln(u(x))$.
- Dérivées : $(\ln x)' = \dfrac{1}{x}$, $\;(\ln u)' = \dfrac{u'}{u}$.
- Limites : en $0^+$ et en $+\infty$, utiliser les croissances comparées ($\dfrac{\ln x}{x} \to 0$, $x\ln x \to 0$).
- Pour une forme $x - \ln x$ : factoriser par $x$.
