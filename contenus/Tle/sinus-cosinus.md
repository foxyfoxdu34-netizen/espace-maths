# Cours

## 1. Rappels sur le cercle trigonométrique

Pour tout réel $x$, on associe le point $M$ du cercle trigonométrique ; $\cos x$ est son abscisse et $\sin x$ son ordonnée.

- Pour tout $x$ : $-1 \leq \cos x \leq 1$, $\;-1 \leq \sin x \leq 1$, $\;\cos^2 x + \sin^2 x = 1$.
- **Valeurs remarquables :**

| $x$ | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\pi$ |
|---|---|---|---|---|---|---|
| $\cos x$ | $1$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ | $0$ | $-1$ |
| $\sin x$ | $0$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $1$ | $0$ |

## 2. Périodicité et parité

- $\cos$ et $\sin$ sont **$2\pi$-périodiques** : $\cos(x + 2\pi) = \cos x$, $\sin(x + 2\pi) = \sin x$.
- $\cos$ est **paire** : $\cos(-x) = \cos x$ (courbe symétrique par rapport à l'axe des ordonnées).
- $\sin$ est **impaire** : $\sin(-x) = -\sin x$ (courbe symétrique par rapport à l'origine).

Il suffit donc d'étudier ces fonctions sur $[0\,;\pi]$, puis de compléter par symétrie et par translation.

## 3. Dérivées

$\sin$ et $\cos$ sont dérivables sur $\mathbb{R}$ :

$$(\sin x)' = \cos x \qquad (\cos x)' = -\sin x$$

Plus généralement : $\big(\sin(ax + b)\big)' = a\cos(ax + b)$, $\;\big(\cos(ax + b)\big)' = -a\sin(ax + b)$, et $(\sin u)' = u'\cos u$, $(\cos u)' = -u'\sin u$.

> **Exemple.** $f(x) = \cos(2x) + 3\sin x$ : $f'(x) = -2\sin(2x) + 3\cos x$.

**Limite à connaître :** $\lim\limits_{x \to 0} \dfrac{\sin x}{x} = 1$ (c'est le nombre dérivé de $\sin$ en $0$).

## 4. Variations et courbes

Sur $[0\,;\pi]$ :
- $\cos' = -\sin \leq 0$ : **$\cos$ décroît** de $1$ à $-1$.
- $\sin' = \cos$ : positif sur $\left[0\,;\frac{\pi}{2}\right]$, négatif sur $\left[\frac{\pi}{2}\,;\pi\right]$ ; **$\sin$ croît** de $0$ à $1$ puis **décroît** de $1$ à $0$.

Les courbes sont des **sinusoïdes** ; celle de $\cos$ se déduit de celle de $\sin$ par translation : $\cos x = \sin\left(x + \frac{\pi}{2}\right)$.

## 5. Équations $\cos x = a$ et $\sin x = a$

Pour $-1 \leq a \leq 1$ :
- si $\cos \alpha = a$, alors $\cos x = a \iff x = \alpha + 2k\pi$ ou $x = -\alpha + 2k\pi$ ($k \in \mathbb{Z}$) ;
- si $\sin \alpha = a$, alors $\sin x = a \iff x = \alpha + 2k\pi$ ou $x = \pi - \alpha + 2k\pi$.

> **Exemple.** Sur $]-\pi\,;\pi]$, $\cos x = \dfrac{1}{2} \iff x = \dfrac{\pi}{3}$ ou $x = -\dfrac{\pi}{3}$.

## 6. Inéquations sur $[-\pi\,;\pi]$

On s'aide du cercle trigonométrique : on repère l'arc où l'abscisse (pour $\cos$) ou l'ordonnée (pour $\sin$) vérifie l'inégalité.

> **Exemple.** Sur $[-\pi\,;\pi]$, $\cos x \geq \dfrac{\sqrt{2}}{2} \iff x \in \left[-\dfrac{\pi}{4}\,;\dfrac{\pi}{4}\right]$ : ce sont les points du cercle dont l'abscisse dépasse $\dfrac{\sqrt{2}}{2}$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Calculer : $\cos\left(\dfrac{2\pi}{3}\right)$, $\;\sin\left(-\dfrac{\pi}{6}\right)$, $\;\cos\left(\dfrac{7\pi}{4}\right)$, $\;\sin\left(\dfrac{5\pi}{6}\right)$.

<details><summary>Corrigé</summary>

- $\cos\left(\dfrac{2\pi}{3}\right) = \cos\left(\pi - \dfrac{\pi}{3}\right) = -\dfrac{1}{2}$.
- $\sin\left(-\dfrac{\pi}{6}\right) = -\sin\dfrac{\pi}{6} = -\dfrac{1}{2}$ (imparité).
- $\cos\left(\dfrac{7\pi}{4}\right) = \cos\left(-\dfrac{\pi}{4} + 2\pi\right) = \dfrac{\sqrt{2}}{2}$.
- $\sin\left(\dfrac{5\pi}{6}\right) = \sin\left(\pi - \dfrac{\pi}{6}\right) = \dfrac{1}{2}$.

</details>

### Exercice 2 · ★★☆☆☆

Calculer la dérivée de :

- a) $f(x) = 3\sin(2x)$
- b) $g(x) = \cos^2 x$
- c) $h(x) = x\sin x$

<details><summary>Corrigé</summary>

a) $f'(x) = 6\cos(2x)$.

b) $g = u^2$ avec $u = \cos$ : $g'(x) = 2\cos x \times (-\sin x) = -2\sin x\cos x$.

c) $h'(x) = \sin x + x\cos x$.

</details>

### Exercice 3 · ★★☆☆☆

Résoudre dans $]-\pi\,;\pi]$ :

- a) $\sin x = \dfrac{\sqrt{3}}{2}$
- b) $\cos x = -\dfrac{\sqrt{2}}{2}$
- c) $\cos x \leq \dfrac{1}{2}$

<details><summary>Corrigé</summary>

a) $x = \dfrac{\pi}{3}$ ou $x = \pi - \dfrac{\pi}{3} = \dfrac{2\pi}{3}$.

b) $x = \dfrac{3\pi}{4}$ ou $x = -\dfrac{3\pi}{4}$.

c) $\cos x = \dfrac{1}{2}$ pour $x = \pm\dfrac{\pi}{3}$. L'abscisse est inférieure à $\dfrac{1}{2}$ sur la partie gauche du cercle : $x \in \left]-\pi\,;-\dfrac{\pi}{3}\right] \cup \left[\dfrac{\pi}{3}\,;\pi\right]$.

</details>

### Exercice 4 · ★★★☆☆

Soit $f(x) = \sin x - \dfrac{x}{2}$ sur $[0\,;\pi]$.

1. Calculer $f'(x)$ et résoudre $f'(x) = 0$ sur $[0\,;\pi]$.
2. Dresser le tableau de variations de $f$ et donner son maximum.

<details><summary>Corrigé</summary>

1. $f'(x) = \cos x - \dfrac{1}{2}$, qui s'annule en $x = \dfrac{\pi}{3}$ sur $[0\,;\pi]$.
2. $\cos$ étant décroissante sur $[0\,;\pi]$, $f'(x) > 0$ sur $\left[0\,;\frac{\pi}{3}\right[$ et $f'(x) < 0$ sur $\left]\frac{\pi}{3}\,;\pi\right]$. $f(0) = 0$, $f\left(\frac{\pi}{3}\right) = \dfrac{\sqrt{3}}{2} - \dfrac{\pi}{6} \approx 0{,}342$, $f(\pi) = -\dfrac{\pi}{2}$. Maximum : $\dfrac{\sqrt{3}}{2} - \dfrac{\pi}{6}$, atteint en $\dfrac{\pi}{3}$.

</details>

### Exercice 5 · ★★★★☆

Montrer que pour tout réel $x \geq 0$, $\sin x \leq x$.

*Indication : étudier $g(x) = x - \sin x$.*

<details><summary>Corrigé</summary>

$g'(x) = 1 - \cos x \geq 0$ car $\cos x \leq 1$. $g$ est croissante sur $[0\,;+\infty[$ et $g(0) = 0$, donc $g(x) \geq 0$ pour $x \geq 0$, c'est-à-dire $\sin x \leq x$.

</details>

### Exercice 6 · ★★★★★

On considère un trapèze isocèle $ABCD$ avec $AB = 2$, $AD = BC = 1$, et on note $\theta \in\, ]0\,;\pi[$ l'angle $\widehat{DAB}$.

1. Montrer que la hauteur du trapèze vaut $\sin\theta$ et que $DC = 2 - 2\cos\theta$.
2. En déduire que son aire vaut $S(\theta) = \sin\theta\,(2 - \cos\theta)$.
3. Montrer que $S'(\theta) = 2\cos\theta - \cos(2\theta)$, puis, en utilisant $\cos(2\theta) = 2\cos^2\theta - 1$, que $S'(\theta) = -2\cos^2\theta + 2\cos\theta + 1$.
4. En posant $X = \cos\theta$, étudier le signe de $S'(\theta)$ et déterminer l'angle $\theta$ qui rend l'aire maximale (valeur approchée en degrés).

<details><summary>Corrigé</summary>

1. Soit $H$ le projeté orthogonal de $D$ sur $(AB)$. Dans le triangle rectangle $AHD$ : $DH = AD\sin\theta = \sin\theta$ et $AH = \cos\theta$ (mesure algébrique, négative si $\theta > \frac{\pi}{2}$). Par symétrie, $DC = AB - 2AH = 2 - 2\cos\theta$.
2. $S = \dfrac{AB + DC}{2} \times DH = \dfrac{4 - 2\cos\theta}{2}\sin\theta = (2 - \cos\theta)\sin\theta$.
3. $S'(\theta) = \cos\theta(2 - \cos\theta) + \sin\theta \times \sin\theta = 2\cos\theta - (\cos^2\theta - \sin^2\theta) = 2\cos\theta - \cos(2\theta)$. Avec $\cos(2\theta) = 2\cos^2\theta - 1$, on obtient $S'(\theta) = -2\cos^2\theta + 2\cos\theta + 1$.
4. Le trinôme $-2X^2 + 2X + 1$ a pour racines $X_1 = \dfrac{1 - \sqrt{3}}{2} \approx -0{,}366$ et $X_2 = \dfrac{1 + \sqrt{3}}{2} \approx 1{,}366$. Pour $X \in\, ]-1\,;1[$, il est positif si $X > X_1$ et négatif si $X < X_1$. Comme $\cos$ est décroissante sur $]0\,;\pi[$, en notant $\theta_0$ l'angle tel que $\cos\theta_0 = \frac{1 - \sqrt{3}}{2}$ : $S' > 0$ sur $]0\,;\theta_0[$ et $S' < 0$ sur $]\theta_0\,;\pi[$. L'aire est maximale pour $\theta = \theta_0 \approx 1{,}946$ rad, soit environ $111{,}5°$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $\cos\dfrac{\pi}{3}$ <details><summary>Réponse</summary>$\dfrac{1}{2}$</details>
2. $\sin\dfrac{\pi}{4}$ <details><summary>Réponse</summary>$\dfrac{\sqrt{2}}{2}$</details>
3. $\cos\pi$ <details><summary>Réponse</summary>$-1$</details>
4. $\sin\left(-\dfrac{\pi}{2}\right)$ <details><summary>Réponse</summary>$-1$</details>
5. $\cos(x + 2\pi) = ?$ <details><summary>Réponse</summary>$\cos x$</details>
6. $\cos(-x) = ?$ et $\sin(-x) = ?$ <details><summary>Réponse</summary>$\cos x$ et $-\sin x$</details>
7. Dérivée de $\sin(3x)$ <details><summary>Réponse</summary>$3\cos(3x)$</details>
8. Dérivée de $\cos(x^2)$ <details><summary>Réponse</summary>$-2x\sin(x^2)$</details>
9. $\cos^2 x + \sin^2 x$ <details><summary>Réponse</summary>$1$</details>
10. $\lim\limits_{x \to 0} \dfrac{\sin x}{x}$ <details><summary>Réponse</summary>$1$</details>
11. Solutions de $\sin x = 0$ sur $]-\pi\,;\pi]$ <details><summary>Réponse</summary>$0$ et $\pi$</details>
12. Sens de variation de $\cos$ sur $[0\,;\pi]$ <details><summary>Réponse</summary>Décroissante</details>

# Fiches méthodes

## Calculer un cosinus ou un sinus « non remarquable »

1. Se ramener à $]-\pi\,;\pi]$ en ajoutant ou retirant des multiples de $2\pi$.
2. Utiliser les symétries : $\cos(\pi - x) = -\cos x$, $\sin(\pi - x) = \sin x$, $\cos(-x) = \cos x$, $\sin(-x) = -\sin x$.
3. Conclure avec une valeur remarquable.

## Résoudre $\cos x = a$ ou $\sin x = a$

1. Trouver un angle $\alpha$ remarquable tel que $\cos\alpha = a$ (ou $\sin\alpha = a$).
2. Écrire les deux familles de solutions : $\pm\alpha$ pour le cosinus, $\alpha$ et $\pi - \alpha$ pour le sinus.
3. Ne garder que celles de l'intervalle demandé. **Toujours faire un dessin du cercle.**

## Étudier une fonction trigonométrique

1. Réduire l'intervalle d'étude grâce à la **périodicité** et à la **parité**.
2. Dériver ; pour étudier le signe de la dérivée, résoudre une inéquation trigonométrique **sur le cercle**.
3. Si la dérivée contient $\cos(2x)$, utiliser $\cos(2x) = 2\cos^2 x - 1$ et poser $X = \cos x$ pour se ramener à un trinôme.
