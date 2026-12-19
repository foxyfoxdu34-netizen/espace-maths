# Cours

## 1. Limite d'une fonction en $+\infty$ ou en $-\infty$

**Limite infinie.** $f$ tend vers $+\infty$ en $+\infty$ si, pour tout réel $A$, $f(x)$ finit par rester dans $[A\,;+\infty[$ lorsque $x$ est assez grand. On note $\lim\limits_{x \to +\infty} f(x) = +\infty$.

**Limite finie.** $f$ tend vers le réel $\ell$ en $+\infty$ si tout intervalle ouvert contenant $\ell$ contient toutes les valeurs $f(x)$ pour $x$ assez grand. On note $\lim\limits_{x \to +\infty} f(x) = \ell$.

**Asymptote horizontale.** Si $\lim\limits_{x \to \pm\infty} f(x) = \ell$, la droite d'équation $y = \ell$ est **asymptote horizontale** à la courbe de $f$ en $\pm\infty$.

> **Exemple.** $f(x) = 2 + \dfrac{1}{x}$. Quand $x \to +\infty$, $\dfrac{1}{x} \to 0$ donc $f(x) \to 2$ : la droite $y = 2$ est asymptote horizontale en $+\infty$.

## 2. Limite en un réel $a$

$f$ tend vers $+\infty$ quand $x$ tend vers $a$ si $f(x)$ devient aussi grand que l'on veut pour $x$ assez proche de $a$. On distingue souvent la limite **à gauche** ($x \to a^-$, $x < a$) et **à droite** ($x \to a^+$, $x > a$).

**Asymptote verticale.** Si $\lim\limits_{x \to a} f(x) = \pm\infty$ (à gauche ou à droite), la droite d'équation $x = a$ est **asymptote verticale**.

> **Exemple.** $f(x) = \dfrac{1}{x - 3}$. Si $x \to 3^+$, $x - 3 \to 0^+$ donc $f(x) \to +\infty$. Si $x \to 3^-$, $x - 3 \to 0^-$ donc $f(x) \to -\infty$. La droite $x = 3$ est asymptote verticale.

## 3. Limites des fonctions de référence

| $f(x)$ | $x^n$ ($n \geq 1$) | $\dfrac{1}{x^n}$ | $\sqrt{x}$ | $\mathrm{e}^x$ |
|---|---|---|---|---|
| en $+\infty$ | $+\infty$ | $0$ | $+\infty$ | $+\infty$ |
| en $-\infty$ | $+\infty$ si $n$ pair, $-\infty$ si $n$ impair | $0$ | — | $0$ |
| en $0^+$ | $0$ | $+\infty$ | $0$ | $1$ |

## 4. Opérations sur les limites

Les règles sont les mêmes que pour les suites (somme, produit, quotient), avec les mêmes **formes indéterminées** : $\infty - \infty$, $0 \times \infty$, $\dfrac{\infty}{\infty}$, $\dfrac{0}{0}$.

**Polynômes et fractions rationnelles en $\pm\infty$** : on factorise par le terme de plus haut degré. Un polynôme a la limite de son terme de plus haut degré ; une fraction rationnelle a la limite du quotient des termes de plus haut degré.

> **Exemple.** $\lim\limits_{x \to -\infty} (2x^3 - 5x^2 + 1) = \lim\limits_{x \to -\infty} 2x^3 = -\infty$.

> **Exemple.** $\lim\limits_{x \to +\infty} \dfrac{3x^2 + 1}{x^2 - 4x} = \lim\limits_{x \to +\infty} \dfrac{3x^2}{x^2} = 3$.

**Composition.** Si $\lim\limits_{x \to a} u(x) = b$ et $\lim\limits_{X \to b} v(X) = c$, alors $\lim\limits_{x \to a} v(u(x)) = c$.

> **Exemple.** $\lim\limits_{x \to +\infty} \mathrm{e}^{-x^2}$ : on pose $X = -x^2 \to -\infty$, et $\lim\limits_{X \to -\infty} \mathrm{e}^X = 0$. Donc la limite vaut $0$.

## 5. Limites et comparaison

- Si $f(x) \geq g(x)$ pour $x$ assez grand et $\lim\limits_{x \to +\infty} g(x) = +\infty$, alors $\lim\limits_{x \to +\infty} f(x) = +\infty$.
- **Gendarmes :** si $g(x) \leq f(x) \leq h(x)$ pour $x$ assez grand et si $g$ et $h$ ont la même limite $\ell$ en $+\infty$, alors $\lim\limits_{x \to +\infty} f(x) = \ell$.

> **Exemple.** $f(x) = \dfrac{\cos x}{x}$ pour $x > 0$ : $-\dfrac{1}{x} \leq f(x) \leq \dfrac{1}{x}$, donc $\lim\limits_{x \to +\infty} f(x) = 0$.

## 6. Croissances comparées

Pour tout entier $n \geq 1$ :

$$\lim_{x \to +\infty} \frac{\mathrm{e}^x}{x^n} = +\infty \qquad\qquad \lim_{x \to -\infty} x^n \mathrm{e}^x = 0$$

« L'exponentielle l'emporte sur les puissances. »

*Démonstration pour $n = 1$.* On étudie $g(x) = \mathrm{e}^x - \dfrac{x^2}{2}$ : $g'(x) = \mathrm{e}^x - x > 0$ (car $\mathrm{e}^x \geq x + 1$), donc $g$ est croissante sur $[0\,;+\infty[$ et $g(0) = 1 > 0$. Ainsi $\mathrm{e}^x > \dfrac{x^2}{2}$, d'où $\dfrac{\mathrm{e}^x}{x} > \dfrac{x}{2}$ pour $x > 0$. Par comparaison, $\lim\limits_{x \to +\infty} \dfrac{\mathrm{e}^x}{x} = +\infty$.

> **Exemple.** $\lim\limits_{x \to +\infty} (x^2 - \mathrm{e}^x)$ : forme « $\infty - \infty$ ». On écrit $x^2 - \mathrm{e}^x = \mathrm{e}^x\left(\dfrac{x^2}{\mathrm{e}^x} - 1\right)$. Or $\dfrac{x^2}{\mathrm{e}^x} \to 0$, donc la parenthèse tend vers $-1$ et la limite vaut $-\infty$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Déterminer les limites suivantes.

- a) $\lim\limits_{x \to +\infty} (x^3 - 2x + 5)$
- b) $\lim\limits_{x \to -\infty} \dfrac{4}{x^2 + 1}$
- c) $\lim\limits_{x \to +\infty} (3 - \mathrm{e}^{-x})$

<details><summary>Corrigé</summary>

a) Terme dominant $x^3 \to +\infty$ : limite $+\infty$.

b) $x^2 + 1 \to +\infty$, donc $\dfrac{4}{x^2 + 1} \to 0$.

c) $-x \to -\infty$ donc $\mathrm{e}^{-x} \to 0$, et la limite vaut $3$.

</details>

### Exercice 2 · ★★☆☆☆

Soit $f(x) = \dfrac{2x - 1}{x + 2}$ définie sur $\mathbb{R} \setminus \{-2\}$.

1. Déterminer les limites de $f$ en $+\infty$ et en $-\infty$. Interpréter graphiquement.
2. Déterminer les limites de $f$ en $-2$ à gauche et à droite. Interpréter graphiquement.

<details><summary>Corrigé</summary>

1. $f(x) = \dfrac{2 - \frac{1}{x}}{1 + \frac{2}{x}} \to 2$ en $\pm\infty$ : la droite $y = 2$ est asymptote horizontale en $+\infty$ et en $-\infty$.
2. En $-2$, le numérateur tend vers $2 \times (-2) - 1 = -5$.
   - Si $x \to -2^+$, $x + 2 \to 0^+$, donc $f(x) \to -\infty$.
   - Si $x \to -2^-$, $x + 2 \to 0^-$, donc $f(x) \to +\infty$.

   La droite $x = -2$ est asymptote verticale.

</details>

### Exercice 3 · ★★☆☆☆

Déterminer $\lim\limits_{x \to +\infty} \dfrac{x + \sin x}{x}$ et $\lim\limits_{x \to +\infty} (x + \sin x)$.

<details><summary>Corrigé</summary>

Pour $x > 0$ : $\dfrac{x - 1}{x} \leq \dfrac{x + \sin x}{x} \leq \dfrac{x + 1}{x}$, soit $1 - \dfrac{1}{x} \leq \dfrac{x + \sin x}{x} \leq 1 + \dfrac{1}{x}$. Par les gendarmes, la première limite vaut $1$.

Pour la seconde, $x + \sin x \geq x - 1$ et $\lim (x - 1) = +\infty$ : par comparaison, la limite vaut $+\infty$.

</details>

### Exercice 4 · ★★★☆☆

Déterminer les limites suivantes en utilisant les croissances comparées.

- a) $\lim\limits_{x \to +\infty} \dfrac{\mathrm{e}^x}{x^3}$
- b) $\lim\limits_{x \to -\infty} x\,\mathrm{e}^x$
- c) $\lim\limits_{x \to +\infty} (x - \mathrm{e}^x)$
- d) $\lim\limits_{x \to +\infty} x\,\mathrm{e}^{-x}$

<details><summary>Corrigé</summary>

a) $+\infty$ (croissance comparée).

b) $0$ (croissance comparée).

c) $x - \mathrm{e}^x = \mathrm{e}^x\left(\dfrac{x}{\mathrm{e}^x} - 1\right)$. Comme $\dfrac{x}{\mathrm{e}^x} \to 0$, la parenthèse tend vers $-1$, donc la limite vaut $-\infty$.

d) $x\,\mathrm{e}^{-x} = \dfrac{x}{\mathrm{e}^x} = \dfrac{1}{\mathrm{e}^x / x}$ et $\dfrac{\mathrm{e}^x}{x} \to +\infty$, donc la limite vaut $0$.

</details>

### Exercice 5 · ★★★★☆

Soit $f(x) = \sqrt{x^2 + 1} - x$ sur $\mathbb{R}$.

1. Quelle forme indéterminée obtient-on en $+\infty$ ?
2. Montrer que $f(x) = \dfrac{1}{\sqrt{x^2 + 1} + x}$ et en déduire $\lim\limits_{x \to +\infty} f(x)$.
3. Déterminer $\lim\limits_{x \to -\infty} f(x)$.

<details><summary>Corrigé</summary>

1. « $\infty - \infty$ ».
2. On multiplie par la quantité conjuguée : $f(x) = \dfrac{(\sqrt{x^2 + 1} - x)(\sqrt{x^2 + 1} + x)}{\sqrt{x^2 + 1} + x} = \dfrac{x^2 + 1 - x^2}{\sqrt{x^2 + 1} + x} = \dfrac{1}{\sqrt{x^2 + 1} + x}$. Le dénominateur tend vers $+\infty$, donc $\lim\limits_{x \to +\infty} f(x) = 0$.
3. En $-\infty$, il n'y a pas de forme indéterminée : $\sqrt{x^2 + 1} \to +\infty$ et $-x \to +\infty$, donc $f(x) \to +\infty$.

</details>

### Exercice 6 · ★★★★★

Soit $f(x) = \dfrac{\mathrm{e}^x - 1}{\mathrm{e}^x + 1}$ définie sur $\mathbb{R}$.

1. Déterminer $\lim\limits_{x \to -\infty} f(x)$.
2. En factorisant par $\mathrm{e}^x$, déterminer $\lim\limits_{x \to +\infty} f(x)$.
3. Montrer que $f$ est impaire, c'est-à-dire $f(-x) = -f(x)$.
4. Calculer $f'(x)$ et dresser le tableau de variations complet de $f$. Quelles sont les asymptotes ?

<details><summary>Corrigé</summary>

1. $\mathrm{e}^x \to 0$, donc $f(x) \to \dfrac{0 - 1}{0 + 1} = -1$.
2. $f(x) = \dfrac{\mathrm{e}^x(1 - \mathrm{e}^{-x})}{\mathrm{e}^x(1 + \mathrm{e}^{-x})} = \dfrac{1 - \mathrm{e}^{-x}}{1 + \mathrm{e}^{-x}} \to \dfrac{1}{1} = 1$.
3. $f(-x) = \dfrac{\mathrm{e}^{-x} - 1}{\mathrm{e}^{-x} + 1}$. En multipliant numérateur et dénominateur par $\mathrm{e}^x$ : $f(-x) = \dfrac{1 - \mathrm{e}^x}{1 + \mathrm{e}^x} = -f(x)$.
4. $f'(x) = \dfrac{\mathrm{e}^x(\mathrm{e}^x + 1) - (\mathrm{e}^x - 1)\mathrm{e}^x}{(\mathrm{e}^x + 1)^2} = \dfrac{2\mathrm{e}^x}{(\mathrm{e}^x + 1)^2} > 0$. $f$ est strictement croissante sur $\mathbb{R}$, de $-1$ (en $-\infty$) à $1$ (en $+\infty$), avec $f(0) = 0$. Les droites $y = -1$ et $y = 1$ sont asymptotes horizontales en $-\infty$ et en $+\infty$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $\lim\limits_{x \to +\infty} \dfrac{1}{x^2}$ <details><summary>Réponse</summary>$0$</details>
2. $\lim\limits_{x \to -\infty} x^3$ <details><summary>Réponse</summary>$-\infty$</details>
3. $\lim\limits_{x \to -\infty} \mathrm{e}^x$ <details><summary>Réponse</summary>$0$</details>
4. $\lim\limits_{x \to 0^+} \dfrac{1}{x}$ <details><summary>Réponse</summary>$+\infty$</details>
5. $\lim\limits_{x \to 0^-} \dfrac{1}{x}$ <details><summary>Réponse</summary>$-\infty$</details>
6. $\lim\limits_{x \to +\infty} \dfrac{5x^2 - 1}{2x^2 + x}$ <details><summary>Réponse</summary>$\dfrac{5}{2}$</details>
7. $\lim\limits_{x \to +\infty} \dfrac{x + 1}{x^2}$ <details><summary>Réponse</summary>$0$</details>
8. $\lim\limits_{x \to +\infty} \dfrac{\mathrm{e}^x}{x^{10}}$ <details><summary>Réponse</summary>$+\infty$</details>
9. $\lim\limits_{x \to -\infty} x^2\mathrm{e}^x$ <details><summary>Réponse</summary>$0$</details>
10. $\lim\limits_{x \to +\infty} \mathrm{e}^{1/x}$ <details><summary>Réponse</summary>$\mathrm{e}^0 = 1$</details>
11. Si $\lim\limits_{x \to +\infty} f(x) = 4$, que peut-on dire de la courbe ? <details><summary>Réponse</summary>La droite $y = 4$ est asymptote horizontale en $+\infty$.</details>
12. $\lim\limits_{x \to +\infty} \sqrt{x} - x$ <details><summary>Réponse</summary>$-\infty$ (factoriser par $x$ : $x\left(\frac{1}{\sqrt{x}} - 1\right)$)</details>

# Fiches méthodes

## Calculer une limite : l'ordre des réflexes

1. **Remplacer** directement : souvent il n'y a pas d'indétermination.
2. Si forme indéterminée, **reconnaître la situation** :
   - polynôme ou quotient de polynômes en $\pm\infty$ → terme de plus haut degré ;
   - racines carrées → quantité conjuguée ;
   - exponentielle et puissances → croissances comparées, après factorisation par le terme qui « l'emporte » ;
   - partie bornée ($\sin$, $\cos$) → comparaison ou gendarmes.
3. **Conclure** avec les règles d'opérations, en citant la propriété utilisée.

## Étudier une limite en un réel où le dénominateur s'annule

1. Calculer la limite du numérateur (souvent un réel non nul $k$).
2. Étudier le **signe du dénominateur** à gauche et à droite de $a$ (tableau de signes).
3. Conclure : $\dfrac{k}{0^+}$ et $\dfrac{k}{0^-}$ donnent $\pm\infty$ selon la règle des signes.
4. Interpréter : asymptote verticale d'équation $x = a$.

## Faire le lien entre limites et asymptotes

- $\lim\limits_{x \to \pm\infty} f(x) = \ell$ ⟺ asymptote **horizontale** $y = \ell$.
- $\lim\limits_{x \to a} f(x) = \pm\infty$ ⟺ asymptote **verticale** $x = a$.
- Pour la **position** de la courbe par rapport à l'asymptote $y = \ell$ : étudier le signe de $f(x) - \ell$.
