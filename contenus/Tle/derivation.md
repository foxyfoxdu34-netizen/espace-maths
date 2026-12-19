# Cours

## 1. Rappels : dérivées usuelles et opérations

| $f(x)$ | $k$ | $x^n$ | $\dfrac{1}{x}$ | $\sqrt{x}$ | $\mathrm{e}^x$ | $\sin x$ | $\cos x$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | $0$ | $nx^{n-1}$ | $-\dfrac{1}{x^2}$ | $\dfrac{1}{2\sqrt{x}}$ | $\mathrm{e}^x$ | $\cos x$ | $-\sin x$ |

$(u + v)' = u' + v'$, $\quad (ku)' = ku'$, $\quad (uv)' = u'v + uv'$, $\quad \left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$.

## 2. Composée de deux fonctions

La **composée** $v \circ u$ est la fonction $x \mapsto v(u(x))$ : on applique d'abord $u$, puis $v$.

> **Exemple.** $u(x) = x^2 + 1$ et $v(X) = \sqrt{X}$. Alors $(v \circ u)(x) = \sqrt{x^2 + 1}$, alors que $(u \circ v)(x) = (\sqrt{x})^2 + 1 = x + 1$ pour $x \geq 0$. En général $v \circ u \neq u \circ v$.

## 3. Dérivée d'une fonction composée

**Théorème.** Si $u$ est dérivable sur $I$ et $v$ dérivable sur un intervalle contenant $u(I)$, alors $v \circ u$ est dérivable sur $I$ et

$$(v \circ u)' = (v' \circ u) \times u' \qquad \text{c'est-à-dire} \qquad \big(v(u(x))\big)' = v'(u(x)) \times u'(x).$$

**Cas particuliers à connaître :**

| Fonction | Dérivée |
|---|---|
| $\mathrm{e}^{u}$ | $u'\,\mathrm{e}^{u}$ |
| $u^n$ | $n\,u'\,u^{n-1}$ |
| $\sqrt{u}$ (avec $u > 0$) | $\dfrac{u'}{2\sqrt{u}}$ |
| $f(ax + b)$ | $a\,f'(ax + b)$ |
| $\cos u$, $\sin u$ | $-u'\sin u$, $\;u'\cos u$ |

> **Exemple.** $f(x) = \mathrm{e}^{3x^2 - 1}$ : $u(x) = 3x^2 - 1$, $u'(x) = 6x$, donc $f'(x) = 6x\,\mathrm{e}^{3x^2 - 1}$.

> **Exemple.** $g(x) = (2x + 5)^4$ : $g'(x) = 4 \times 2 \times (2x + 5)^3 = 8(2x + 5)^3$.

> **Exemple.** $h(x) = \sqrt{x^2 + 1}$ : $h'(x) = \dfrac{2x}{2\sqrt{x^2 + 1}} = \dfrac{x}{\sqrt{x^2 + 1}}$.

## 4. Dérivée seconde

Si $f'$ est elle-même dérivable, sa dérivée est la **dérivée seconde** de $f$, notée $f''$.

> **Exemple.** $f(x) = x^3 - 3x^2$ : $f'(x) = 3x^2 - 6x$ et $f''(x) = 6x - 6$.

## 5. Convexité

**Définition.** $f$ est **convexe** sur $I$ si sa courbe est située **en dessous de ses cordes** (segments reliant deux points de la courbe) sur $I$. Elle est **concave** si sa courbe est au-dessus de ses cordes.

**Théorème (admis).** Pour $f$ deux fois dérivable sur $I$, les propriétés suivantes sont équivalentes :
- $f$ est convexe sur $I$ ;
- la courbe de $f$ est **au-dessus de ses tangentes** sur $I$ ;
- $f'$ est **croissante** sur $I$ ;
- $f'' \geq 0$ sur $I$.

> **Exemple.** $x \mapsto x^2$ et $x \mapsto \mathrm{e}^x$ sont convexes sur $\mathbb{R}$ (dérivées secondes $2$ et $\mathrm{e}^x$, positives). $x \mapsto \sqrt{x}$ est concave sur $]0\,;+\infty[$.

*Démonstration : si $f'' \geq 0$, la courbe est au-dessus de ses tangentes.* Soit $a \in I$ et $g(x) = f(x) - [f'(a)(x - a) + f(a)]$. Alors $g'(x) = f'(x) - f'(a)$. Comme $f'' \geq 0$, $f'$ est croissante : $g'(x) \leq 0$ pour $x \leq a$ et $g'(x) \geq 0$ pour $x \geq a$. Donc $g$ admet un minimum en $a$, qui vaut $g(a) = 0$ : $g(x) \geq 0$ pour tout $x$.

## 6. Point d'inflexion

Un **point d'inflexion** est un point où la courbe **traverse sa tangente** : la convexité change. Pour $f$ deux fois dérivable, cela se produit lorsque $f''$ **s'annule en changeant de signe**.

> **Exemple.** $f(x) = x^3 - 3x^2$ : $f''(x) = 6(x - 1)$ change de signe en $1$. Le point $A(1\,; -2)$ est un point d'inflexion. $f$ est concave sur $]-\infty\,;1]$ et convexe sur $[1\,;+\infty[$.

## 7. Utiliser la convexité pour démontrer une inégalité

Une fonction convexe est au-dessus de ses tangentes. Ainsi, $\exp$ étant convexe et sa tangente en $0$ étant $y = x + 1$ :

$$\text{pour tout réel } x, \quad \mathrm{e}^x \geq x + 1.$$

# Exercices

### Exercice 1 · ★☆☆☆☆

Calculer la dérivée de chaque fonction.

- a) $f(x) = \mathrm{e}^{-2x}$
- b) $g(x) = (x^2 - 3)^5$
- c) $h(x) = \sqrt{4x + 1}$ sur $\left]-\frac{1}{4}\,;+\infty\right[$
- d) $k(x) = \cos(3x + 1)$

<details><summary>Corrigé</summary>

a) $f'(x) = -2\mathrm{e}^{-2x}$.

b) $g'(x) = 5 \times 2x \times (x^2 - 3)^4 = 10x(x^2 - 3)^4$.

c) $h'(x) = \dfrac{4}{2\sqrt{4x + 1}} = \dfrac{2}{\sqrt{4x + 1}}$.

d) $k'(x) = -3\sin(3x + 1)$.

</details>

### Exercice 2 · ★★☆☆☆

Soit $f(x) = x\,\mathrm{e}^{-x}$ sur $\mathbb{R}$.

1. Calculer $f'(x)$ et $f''(x)$.
2. Étudier la convexité de $f$ et préciser son point d'inflexion.

<details><summary>Corrigé</summary>

1. $f'(x) = \mathrm{e}^{-x} - x\mathrm{e}^{-x} = (1 - x)\mathrm{e}^{-x}$, puis $f''(x) = -\mathrm{e}^{-x} - (1 - x)\mathrm{e}^{-x} = (x - 2)\mathrm{e}^{-x}$.
2. $\mathrm{e}^{-x} > 0$, donc $f''(x)$ a le signe de $x - 2$. $f$ est concave sur $]-\infty\,;2]$ et convexe sur $[2\,;+\infty[$. Point d'inflexion : $\left(2\,; \dfrac{2}{\mathrm{e}^2}\right)$.

</details>

### Exercice 3 · ★★☆☆☆

On donne le tableau de signes de $f''$ sur $[-3\,;4]$ : $f''$ est positive sur $[-3\,;-1]$, négative sur $[-1\,;2]$ et positive sur $[2\,;4]$.

1. Sur quels intervalles $f$ est-elle convexe ? concave ?
2. Combien la courbe de $f$ a-t-elle de points d'inflexion ? Quelles sont leurs abscisses ?
3. Que peut-on dire du sens de variation de $f'$ ?

<details><summary>Corrigé</summary>

1. Convexe sur $[-3\,;-1]$ et sur $[2\,;4]$ ; concave sur $[-1\,;2]$.
2. Deux points d'inflexion, d'abscisses $-1$ et $2$ ($f''$ y change de signe).
3. $f'$ est croissante sur $[-3\,;-1]$, décroissante sur $[-1\,;2]$, croissante sur $[2\,;4]$.

</details>

### Exercice 4 · ★★★☆☆

Soit $f(x) = \dfrac{1}{1 + \mathrm{e}^{-x}}$ sur $\mathbb{R}$.

1. Montrer que $f'(x) = \dfrac{\mathrm{e}^{-x}}{(1 + \mathrm{e}^{-x})^2}$ et en déduire les variations de $f$.
2. Déterminer les limites de $f$ en $\pm\infty$.

<details><summary>Corrigé</summary>

1. $f = \dfrac{1}{v}$ avec $v(x) = 1 + \mathrm{e}^{-x}$ et $v'(x) = -\mathrm{e}^{-x}$. Donc $f'(x) = -\dfrac{v'(x)}{v(x)^2} = \dfrac{\mathrm{e}^{-x}}{(1 + \mathrm{e}^{-x})^2} > 0$ : $f$ est strictement croissante sur $\mathbb{R}$.
2. En $+\infty$, $\mathrm{e}^{-x} \to 0$ donc $f(x) \to 1$. En $-\infty$, $\mathrm{e}^{-x} \to +\infty$ donc $f(x) \to 0$.

</details>

### Exercice 5 · ★★★★☆

1. Justifier que la fonction exponentielle est convexe sur $\mathbb{R}$.
2. Déterminer l'équation de sa tangente au point d'abscisse $1$.
3. En déduire que pour tout réel $x$, $\mathrm{e}^x \geq \mathrm{e}\,x$.

<details><summary>Corrigé</summary>

1. $(\mathrm{e}^x)'' = \mathrm{e}^x > 0$ sur $\mathbb{R}$ : la fonction est convexe.
2. $y = \mathrm{e}^1(x - 1) + \mathrm{e}^1$, soit $y = \mathrm{e}\,x$.
3. Une fonction convexe est au-dessus de ses tangentes, donc pour tout $x$ : $\mathrm{e}^x \geq \mathrm{e}\,x$.

</details>

### Exercice 6 · ★★★★★

Soit $f(x) = x^4 - 6x^2 + 3$ sur $\mathbb{R}$, de courbe $\mathcal{C}$.

1. Étudier la convexité de $f$ et déterminer les points d'inflexion de $\mathcal{C}$.
2. Déterminer l'équation de la tangente $T$ à $\mathcal{C}$ au point d'abscisse $1$.
3. Étudier la position relative de $\mathcal{C}$ et $T$ en factorisant $f(x) - (\text{équation de } T)$.

<details><summary>Corrigé</summary>

1. $f'(x) = 4x^3 - 12x$, $f''(x) = 12x^2 - 12 = 12(x - 1)(x + 1)$. $f''$ est positive sur $]-\infty\,;-1]$ et sur $[1\,;+\infty[$, négative sur $[-1\,;1]$. $f$ est convexe sur $]-\infty\,;-1]$ et $[1\,;+\infty[$, concave sur $[-1\,;1]$. Points d'inflexion : $(-1\,;-2)$ et $(1\,;-2)$.
2. $f(1) = -2$, $f'(1) = -8$. $T : y = -8(x - 1) - 2 = -8x + 6$.
3. $f(x) - (-8x + 6) = x^4 - 6x^2 + 8x - 3$. On sait que $1$ est racine double (point de tangence) : $x^4 - 6x^2 + 8x - 3 = (x - 1)^2(x^2 + 2x - 3) = (x - 1)^3(x + 3)$. Signe : $(x - 1)^3(x + 3)$ est positif pour $x < -3$, négatif sur $]-3\,;1[$, positif pour $x > 1$. $\mathcal{C}$ est au-dessus de $T$ sur $]-\infty\,;-3]$ et sur $[1\,;+\infty[$, en dessous sur $[-3\,;1]$. Au point d'inflexion $x = 1$, la courbe traverse bien sa tangente.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Dérivée de $\mathrm{e}^{5x}$ <details><summary>Réponse</summary>$5\mathrm{e}^{5x}$</details>
2. Dérivée de $(3x - 1)^2$ <details><summary>Réponse</summary>$6(3x - 1)$</details>
3. Dérivée de $\sqrt{2x}$ <details><summary>Réponse</summary>$\dfrac{1}{\sqrt{2x}}$</details>
4. Dérivée de $\mathrm{e}^{x^2}$ <details><summary>Réponse</summary>$2x\,\mathrm{e}^{x^2}$</details>
5. Dérivée de $\sin(2x)$ <details><summary>Réponse</summary>$2\cos(2x)$</details>
6. Dérivée de $\dfrac{1}{x^2 + 1}$ <details><summary>Réponse</summary>$-\dfrac{2x}{(x^2 + 1)^2}$</details>
7. Dérivée seconde de $x^3$ <details><summary>Réponse</summary>$6x$</details>
8. $f'' > 0$ sur $I$ : convexe ou concave ? <details><summary>Réponse</summary>Convexe</details>
9. $f'$ décroissante sur $I$ : convexe ou concave ? <details><summary>Réponse</summary>Concave</details>
10. $x \mapsto -x^2$ est-elle convexe ? <details><summary>Réponse</summary>Non, concave ($f'' = -2 < 0$).</details>
11. Si $u(x) = x + 1$ et $v(x) = x^2$, que vaut $(v \circ u)(2)$ ? <details><summary>Réponse</summary>$v(3) = 9$</details>
12. Inégalité tangente classique pour l'exponentielle ? <details><summary>Réponse</summary>$\mathrm{e}^x \geq x + 1$ pour tout réel $x$.</details>

# Fiches méthodes

## Dériver une fonction composée

1. Repérer la fonction « extérieure » $v$ et la fonction « intérieure » $u$.
2. Calculer $u'$.
3. Appliquer la formule du tableau : $\mathrm{e}^u \to u'\mathrm{e}^u$, $u^n \to nu'u^{n-1}$, $\sqrt{u} \to \dfrac{u'}{2\sqrt{u}}$.
4. Simplifier et **factoriser** : c'est la forme factorisée qui sert à étudier le signe.

## Étudier la convexité d'une fonction

1. Calculer $f'$, puis $f''$.
2. Étudier le **signe de $f''$** (factoriser ; une exponentielle est toujours positive).
3. $f'' \geq 0$ → convexe ; $f'' \leq 0$ → concave.
4. Points d'inflexion : là où $f''$ **s'annule en changeant de signe**. Calculer leur ordonnée.

## Démontrer une inégalité par la convexité

1. Reconnaître une fonction convexe (ou concave) et une tangente (ou une corde).
2. Écrire l'équation de la tangente en un point bien choisi.
3. Conclure : convexe → courbe **au-dessus** de ses tangentes ; concave → **en dessous**.

## Lire un graphique de $f'$ ou de $f''$

- Courbe de $f'$ : $f'$ croissante ⟺ $f$ convexe ; un **extremum** de $f'$ correspond à un point d'inflexion de $f$.
- Courbe de $f''$ : son **signe** donne la convexité ; ses **changements de signe**, les points d'inflexion.
