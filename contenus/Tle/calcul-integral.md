# Cours

## 1. Intégrale d'une fonction continue positive

Le plan est muni d'un repère orthogonal ; l'**unité d'aire** (u.a.) est l'aire du rectangle construit sur les vecteurs unités.

**Définition.** Soit $f$ continue et **positive** sur $[a\,;b]$. L'**intégrale de $a$ à $b$ de $f$**, notée $\displaystyle\int_a^b f(x)\,\mathrm{d}x$, est l'aire (en u.a.) du domaine compris entre la courbe de $f$, l'axe des abscisses et les droites $x = a$ et $x = b$.

> **Exemple.** $\displaystyle\int_0^2 3\,\mathrm{d}x = 6$ (rectangle $2 \times 3$) et $\displaystyle\int_0^4 x\,\mathrm{d}x = 8$ (triangle de base $4$ et de hauteur $4$).

## 2. Intégrale et primitive

**Théorème.** Si $f$ est continue et positive sur $[a\,;b]$, la fonction $F_a : x \mapsto \displaystyle\int_a^x f(t)\,\mathrm{d}t$ est **la primitive de $f$ qui s'annule en $a$**.

**Conséquence.** Pour toute primitive $F$ de $f$ :

$$\int_a^b f(x)\,\mathrm{d}x = F(b) - F(a) = \Big[F(x)\Big]_a^b$$

Cette égalité **définit** l'intégrale lorsque $f$ est continue de signe quelconque.

> **Exemple.** $\displaystyle\int_1^3 (2x + 1)\,\mathrm{d}x = \Big[x^2 + x\Big]_1^3 = (9 + 3) - (1 + 1) = 10$.

> **Exemple.** $\displaystyle\int_0^1 \mathrm{e}^{2x}\,\mathrm{d}x = \left[\frac{1}{2}\mathrm{e}^{2x}\right]_0^1 = \frac{\mathrm{e}^2 - 1}{2}$.

## 3. Propriétés

Pour $f$, $g$ continues sur un intervalle contenant $a$, $b$, $c$ :

- **Chasles :** $\displaystyle\int_a^b f + \int_b^c f = \int_a^c f$ ; $\quad\displaystyle\int_a^a f = 0$ ; $\quad\displaystyle\int_b^a f = -\int_a^b f$.
- **Linéarité :** $\displaystyle\int_a^b (\lambda f + \mu g) = \lambda\int_a^b f + \mu\int_a^b g$.
- **Positivité :** si $a \leq b$ et $f \geq 0$ sur $[a\,;b]$, alors $\displaystyle\int_a^b f \geq 0$.
- **Intégration des inégalités :** si $a \leq b$ et $f \leq g$ sur $[a\,;b]$, alors $\displaystyle\int_a^b f \leq \int_a^b g$.

> **Exemple.** Pour $x \in [0\,;1]$, $0 \leq x^2 \leq x$, donc $0 \leq \displaystyle\int_0^1 x^2\mathrm{e}^{x}\,\mathrm{d}x \leq \int_0^1 x\,\mathrm{e}^{x}\,\mathrm{d}x$.

## 4. Aire et signe

- Si $f \leq 0$ sur $[a\,;b]$, l'aire du domaine vaut $-\displaystyle\int_a^b f(x)\,\mathrm{d}x$.
- **Aire entre deux courbes :** si $f \geq g$ sur $[a\,;b]$, l'aire comprise entre les courbes vaut $\displaystyle\int_a^b \big(f(x) - g(x)\big)\,\mathrm{d}x$.

> **Exemple.** Aire entre $y = x$ et $y = x^2$ sur $[0\,;1]$ (où $x \geq x^2$) : $\displaystyle\int_0^1 (x - x^2)\,\mathrm{d}x = \left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = \frac{1}{6}$ u.a.

## 5. Valeur moyenne

La **valeur moyenne** de $f$ sur $[a\,;b]$ ($a < b$) est $\;\mu = \dfrac{1}{b - a}\displaystyle\int_a^b f(x)\,\mathrm{d}x$.

Interprétation : c'est la hauteur du rectangle de base $[a\,;b]$ qui a la même aire que le domaine sous la courbe.

> **Exemple.** Valeur moyenne de $x \mapsto x^2$ sur $[0\,;3]$ : $\dfrac{1}{3}\left[\dfrac{x^3}{3}\right]_0^3 = \dfrac{1}{3} \times 9 = 3$.

## 6. Intégration par parties

**Théorème.** Si $u$ et $v$ sont dérivables à dérivées continues sur $[a\,;b]$ :

$$\int_a^b u(x)\,v'(x)\,\mathrm{d}x = \Big[u(x)\,v(x)\Big]_a^b - \int_a^b u'(x)\,v(x)\,\mathrm{d}x$$

*Démonstration.* $(uv)' = u'v + uv'$, donc $uv' = (uv)' - u'v$. On intègre de $a$ à $b$ ; une primitive de $(uv)'$ est $uv$.

> **Exemple.** $I = \displaystyle\int_0^1 x\,\mathrm{e}^x\,\mathrm{d}x$. On pose $u(x) = x$, $v'(x) = \mathrm{e}^x$, donc $u'(x) = 1$ et $v(x) = \mathrm{e}^x$.
> $I = \Big[x\mathrm{e}^x\Big]_0^1 - \displaystyle\int_0^1 \mathrm{e}^x\,\mathrm{d}x = \mathrm{e} - (\mathrm{e} - 1) = 1$.

## 7. Calcul approché : méthode des rectangles

On découpe $[a\,;b]$ en $n$ intervalles de largeur $h = \dfrac{b - a}{n}$ et on additionne les aires des rectangles.

```python
from math import exp

def rectangles(f, a, b, n):
    h = (b - a) / n
    s = 0
    for k in range(n):
        s = s + h * f(a + k * h)   # rectangles « à gauche »
    return s

print(rectangles(lambda x: exp(-x**2), 0, 1, 1000))   # environ 0.7471
```

# Exercices

### Exercice 1 · ★☆☆☆☆

Calculer :

- a) $\displaystyle\int_0^2 (x^2 - 1)\,\mathrm{d}x$
- b) $\displaystyle\int_1^{\mathrm{e}} \frac{1}{x}\,\mathrm{d}x$
- c) $\displaystyle\int_0^{\pi} \sin x\,\mathrm{d}x$

<details><summary>Corrigé</summary>

a) $\left[\dfrac{x^3}{3} - x\right]_0^2 = \dfrac{8}{3} - 2 = \dfrac{2}{3}$.

b) $\Big[\ln x\Big]_1^{\mathrm{e}} = 1 - 0 = 1$.

c) $\Big[-\cos x\Big]_0^{\pi} = -(-1) - (-1) = 2$.

</details>

### Exercice 2 · ★★☆☆☆

Calculer $\displaystyle\int_0^1 \frac{2x}{x^2 + 1}\,\mathrm{d}x$ et $\displaystyle\int_0^1 x\,\mathrm{e}^{-x^2}\,\mathrm{d}x$.

<details><summary>Corrigé</summary>

- Forme $\dfrac{u'}{u}$ : $\Big[\ln(x^2 + 1)\Big]_0^1 = \ln 2$.
- $x\mathrm{e}^{-x^2} = -\dfrac{1}{2} \times (-2x)\mathrm{e}^{-x^2}$ : $\left[-\dfrac{1}{2}\mathrm{e}^{-x^2}\right]_0^1 = -\dfrac{1}{2}\mathrm{e}^{-1} + \dfrac{1}{2} = \dfrac{1 - \mathrm{e}^{-1}}{2}$.

</details>

### Exercice 3 · ★★☆☆☆

Calculer l'aire du domaine compris entre la parabole $y = 4 - x^2$ et l'axe des abscisses.

<details><summary>Corrigé</summary>

$4 - x^2 \geq 0 \iff x \in [-2\,;2]$. Aire $= \displaystyle\int_{-2}^2 (4 - x^2)\,\mathrm{d}x = \left[4x - \frac{x^3}{3}\right]_{-2}^2 = \left(8 - \frac{8}{3}\right) - \left(-8 + \frac{8}{3}\right) = \frac{32}{3}$ u.a.

</details>

### Exercice 4 · ★★★☆☆

À l'aide d'une intégration par parties, calculer :

- a) $\displaystyle\int_1^{\mathrm{e}} \ln x\,\mathrm{d}x$ (poser $u = \ln x$, $v' = 1$)
- b) $\displaystyle\int_0^{\pi} x\cos x\,\mathrm{d}x$

<details><summary>Corrigé</summary>

a) $u = \ln x$, $u' = \dfrac{1}{x}$, $v = x$ : $\Big[x\ln x\Big]_1^{\mathrm{e}} - \displaystyle\int_1^{\mathrm{e}} 1\,\mathrm{d}x = \mathrm{e} - (\mathrm{e} - 1) = 1$.

b) $u = x$, $v' = \cos x$, $u' = 1$, $v = \sin x$ : $\Big[x\sin x\Big]_0^{\pi} - \displaystyle\int_0^{\pi} \sin x\,\mathrm{d}x = 0 - 2 = -2$.

</details>

### Exercice 5 · ★★★★☆

On pose, pour $n \geq 0$, $I_n = \displaystyle\int_0^1 x^n\,\mathrm{e}^{-x}\,\mathrm{d}x$.

1. Calculer $I_0$.
2. Montrer que pour tout $n$, $0 \leq I_n \leq \dfrac{1}{n + 1}$. En déduire la limite de $(I_n)$.
3. Montrer que $(I_n)$ est décroissante.

<details><summary>Corrigé</summary>

1. $I_0 = \Big[-\mathrm{e}^{-x}\Big]_0^1 = 1 - \mathrm{e}^{-1}$.
2. Pour $x \in [0\,;1]$ : $0 \leq \mathrm{e}^{-x} \leq 1$, donc $0 \leq x^n\mathrm{e}^{-x} \leq x^n$. En intégrant : $0 \leq I_n \leq \displaystyle\int_0^1 x^n\,\mathrm{d}x = \frac{1}{n + 1}$. Par les gendarmes, $\lim I_n = 0$.
3. $I_{n+1} - I_n = \displaystyle\int_0^1 x^n(x - 1)\mathrm{e}^{-x}\,\mathrm{d}x$. Sur $[0\,;1]$, $x^n \geq 0$, $x - 1 \leq 0$, $\mathrm{e}^{-x} > 0$ : l'intégrande est négative, donc $I_{n+1} \leq I_n$.

</details>

### Exercice 6 · ★★★★★

On reprend $I_n = \displaystyle\int_0^1 x^n\,\mathrm{e}^{-x}\,\mathrm{d}x$.

1. Par une intégration par parties, montrer que $I_{n+1} = (n + 1)I_n - \dfrac{1}{\mathrm{e}}$.
2. Calculer $I_1$ et $I_2$.
3. Écrire un programme Python qui calcule $I_{10}$ avec cette relation. Le résultat affiché (en flottants) est-il fiable ? Expliquer.

<details><summary>Corrigé</summary>

1. $u = x^{n+1}$, $v' = \mathrm{e}^{-x}$, $u' = (n + 1)x^n$, $v = -\mathrm{e}^{-x}$ :
$I_{n+1} = \Big[-x^{n+1}\mathrm{e}^{-x}\Big]_0^1 + (n + 1)\displaystyle\int_0^1 x^n\mathrm{e}^{-x}\,\mathrm{d}x = -\mathrm{e}^{-1} + (n + 1)I_n$.
2. $I_1 = I_0 - \mathrm{e}^{-1} = 1 - \dfrac{2}{\mathrm{e}}$ ; $I_2 = 2I_1 - \mathrm{e}^{-1} = 2 - \dfrac{5}{\mathrm{e}}$.
3. 
```python
from math import exp
I = 1 - exp(-1)
for n in range(10):
    I = (n + 1) * I - exp(-1)
print(I)
```
Le résultat est **peu fiable** pour $n$ grand : l'erreur d'arrondi initiale est multipliée par $1 \times 2 \times \dots \times n = n!$. Pour $n = 10$, l'erreur reste faible ($10! \approx 3{,}6 \times 10^6$ fois $10^{-16}$), mais pour $n = 20$ le programme affiche des valeurs absurdes, alors qu'on sait que $0 \leq I_n \leq \frac{1}{n+1}$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $\displaystyle\int_0^3 2\,\mathrm{d}x$ <details><summary>Réponse</summary>$6$</details>
2. $\displaystyle\int_0^1 x\,\mathrm{d}x$ <details><summary>Réponse</summary>$\dfrac{1}{2}$</details>
3. $\displaystyle\int_0^1 x^2\,\mathrm{d}x$ <details><summary>Réponse</summary>$\dfrac{1}{3}$</details>
4. $\displaystyle\int_0^1 \mathrm{e}^x\,\mathrm{d}x$ <details><summary>Réponse</summary>$\mathrm{e} - 1$</details>
5. $\displaystyle\int_1^2 \frac{1}{x}\,\mathrm{d}x$ <details><summary>Réponse</summary>$\ln 2$</details>
6. $\displaystyle\int_2^2 f(x)\,\mathrm{d}x$ <details><summary>Réponse</summary>$0$</details>
7. Si $\displaystyle\int_0^3 f = 5$, que vaut $\displaystyle\int_3^0 f$ ? <details><summary>Réponse</summary>$-5$</details>
8. Si $\displaystyle\int_0^2 f = 3$ et $\displaystyle\int_2^5 f = 4$, que vaut $\displaystyle\int_0^5 f$ ? <details><summary>Réponse</summary>$7$ (Chasles)</details>
9. Valeur moyenne de $x \mapsto 2x$ sur $[0\,;4]$ <details><summary>Réponse</summary>$4$</details>
10. $\displaystyle\int_{-1}^1 x^3\,\mathrm{d}x$ <details><summary>Réponse</summary>$0$ (fonction impaire)</details>
11. Signe de $\displaystyle\int_0^1 (x^2 - 1)\,\mathrm{d}x$ <details><summary>Réponse</summary>Négatif (intégrande négative sur $[0\,;1]$)</details>
12. Formule de l'intégration par parties <details><summary>Réponse</summary>$\displaystyle\int_a^b uv' = [uv]_a^b - \int_a^b u'v$</details>

# Fiches méthodes

## Calculer une intégrale

1. Chercher une **primitive** $F$ de $f$ (formes usuelles ou composées).
2. Écrire $\Big[F(x)\Big]_a^b = F(b) - F(a)$, en **mettant des parenthèses** autour de $F(a)$.
3. Si aucune primitive n'est évidente et qu'on a un **produit** ($x\mathrm{e}^x$, $x\cos x$, $\ln x$…), penser à l'**intégration par parties** : on dérive le facteur qui se simplifie (souvent le polynôme ou le $\ln$).

## Calculer une aire

1. Étudier le **signe** de $f$ (ou de $f - g$) sur l'intervalle.
2. Découper l'intervalle selon le signe si besoin (Chasles).
3. Aire $= \displaystyle\int (\text{courbe du haut} - \text{courbe du bas})$.
4. Donner le résultat en **u.a.**, puis en $\text{cm}^2$ si l'unité graphique est donnée.

## Encadrer une intégrale ou étudier une suite d'intégrales

1. Encadrer la fonction sur l'intervalle ($0 \leq \mathrm{e}^{-x} \leq 1$ sur $[0\,;1]$, etc.).
2. **Intégrer l'encadrement** (avec $a \leq b$).
3. Pour une suite $I_n$ : signe de $I_{n+1} - I_n$ en étudiant le signe de l'intégrande ; limite par les **gendarmes** ; relation de récurrence par **intégration par parties**.
