# Cours

## 1. Cercle trigonométrique et radian

Le plan est muni d'un repère orthonormé $(O\,;I,J)$.

**Définition.** Le **cercle trigonométrique** est le cercle de centre $O$ et de rayon $1$, orienté dans le **sens direct** (sens inverse des aiguilles d'une montre).

Son périmètre vaut $2\pi$.

**Définition.** Le **radian** est la mesure de l'angle au centre qui intercepte un arc de longueur $1$ sur le cercle trigonométrique. Ainsi $360° = 2\pi$ rad et $180° = \pi$ rad.

| Degrés | $0$ | $30$ | $45$ | $60$ | $90$ | $180$ | $360$ |
|---|---|---|---|---|---|---|---|
| Radians | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\pi$ | $2\pi$ |

> **Exemple.** $72° = 72 \times \dfrac{\pi}{180} = \dfrac{2\pi}{5}$ rad ; $\dfrac{7\pi}{12}$ rad $= \dfrac{7 \times 180}{12} = 105°$.

## 2. Enroulement de la droite réelle

On « enroule » autour du cercle une droite graduée tangente en $I$, d'origine $I$ : la partie positive dans le sens direct, la partie négative dans le sens indirect.

**Définition.** À chaque réel $x$ correspond ainsi un unique point $M$ du cercle : c'est l'**image** de $x$ sur le cercle trigonométrique. La longueur de l'arc $\overset{\frown}{IM}$ parcouru vaut $|x|$.

**Propriété.** Deux réels $x$ et $x + 2k\pi$ ($k \in \mathbb{Z}$) ont la **même image** : on a fait $k$ tours complets en plus.

> **Exemple.** $\dfrac{17\pi}{6} = \dfrac{5\pi}{6} + 2\pi$ : même image que $\dfrac{5\pi}{6}$.

## 3. Cosinus et sinus d'un réel

**Définition.** Soit $x$ un réel et $M$ son image sur le cercle trigonométrique. Le **cosinus** de $x$ est l'abscisse de $M$, le **sinus** de $x$ est son ordonnée : $M(\cos x\,;\sin x)$.

**Propriétés.** Pour tout réel $x$ et tout entier $k$ :

- $-1 \leq \cos x \leq 1$ et $-1 \leq \sin x \leq 1$ ;
- $\cos^2 x + \sin^2 x = 1$ (Pythagore, car $OM = 1$) ;
- $\cos(x + 2k\pi) = \cos x$ et $\sin(x + 2k\pi) = \sin x$.

**Lien avec le triangle rectangle.** Si $0 < x < \dfrac{\pi}{2}$, le triangle $OHM$, où $H$ est le projeté de $M$ sur $(OI)$, est rectangle en $H$ d'hypoténuse $OM = 1$ : on retrouve $\cos x = \dfrac{OH}{OM}$ (adjacent sur hypoténuse) et $\sin x = \dfrac{HM}{OM}$ (opposé sur hypoténuse).

## 4. Valeurs remarquables

| $x$ | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\pi$ |
|---|---|---|---|---|---|---|
| $\cos x$ | $1$ | $\dfrac{\sqrt{3} }{2}$ | $\dfrac{\sqrt{2} }{2}$ | $\dfrac{1}{2}$ | $0$ | $-1$ |
| $\sin x$ | $0$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2} }{2}$ | $\dfrac{\sqrt{3} }{2}$ | $1$ | $0$ |

*Démonstration : $\sin\dfrac{\pi}{4}$.* Soit $M$ l'image de $\dfrac{\pi}{4}$ et $H$ son projeté sur $(OI)$. Le triangle $OHM$ est rectangle en $H$ avec un angle de $45°$ en $O$ : il est isocèle, donc $OH = HM$, c'est-à-dire $\cos\dfrac{\pi}{4} = \sin\dfrac{\pi}{4}$. Avec $\cos^2 + \sin^2 = 1$ : $2\sin^2\dfrac{\pi}{4} = 1$, et comme $\sin\dfrac{\pi}{4} > 0$, $\sin\dfrac{\pi}{4} = \dfrac{1}{\sqrt{2} } = \dfrac{\sqrt{2} }{2}$.

*Démonstration : $\cos\dfrac{\pi}{3}$ et $\sin\dfrac{\pi}{3}$.* Soit $M$ l'image de $\dfrac{\pi}{3}$. Le triangle $OIM$ est isocèle en $O$ ($OI = OM = 1$) avec un angle de $60°$ en $O$ : ses deux autres angles valent aussi $60°$, il est **équilatéral**. La hauteur issue de $M$ est aussi médiane : le projeté $H$ de $M$ est le milieu de $[OI]$, donc $\cos\dfrac{\pi}{3} = OH = \dfrac{1}{2}$. Puis $\sin^2\dfrac{\pi}{3} = 1 - \dfrac{1}{4} = \dfrac{3}{4}$, et comme $\sin\dfrac{\pi}{3} > 0$, $\sin\dfrac{\pi}{3} = \dfrac{\sqrt{3} }{2}$.

## 5. Angles associés

Les symétries du cercle donnent, pour tout réel $x$ :

| Symétrie | Réel associé | $\cos$ | $\sin$ |
|---|---|---|---|
| par rapport à l'axe des abscisses | $-x$ | $\cos x$ | $-\sin x$ |
| par rapport à l'origine | $\pi + x$ | $-\cos x$ | $-\sin x$ |
| par rapport à l'axe des ordonnées | $\pi - x$ | $-\cos x$ | $\sin x$ |
| par rapport à la droite $y = x$ | $\dfrac{\pi}{2} - x$ | $\sin x$ | $\cos x$ |
| (rotation d'un quart de tour) | $\dfrac{\pi}{2} + x$ | $-\sin x$ | $\cos x$ |

> **Exemple.** $\cos\dfrac{2\pi}{3} = \cos\left(\pi - \dfrac{\pi}{3}\right) = -\dfrac{1}{2}$ ; $\sin\dfrac{7\pi}{6} = \sin\left(\pi + \dfrac{\pi}{6}\right) = -\dfrac{1}{2}$ ; $\cos\left(-\dfrac{\pi}{4}\right) = \dfrac{\sqrt{2} }{2}$.

## 6. Équations $\cos x = \cos a$ et $\sin x = \sin a$

Deux points du cercle ont la même abscisse s'ils sont confondus ou symétriques par rapport à l'axe des abscisses ; la même ordonnée s'ils sont confondus ou symétriques par rapport à l'axe des ordonnées.

**Propriété.**

- $\cos x = \cos a \iff x = a + 2k\pi$ ou $x = -a + 2k\pi$, avec $k \in \mathbb{Z}$ ;
- $\sin x = \sin a \iff x = a + 2k\pi$ ou $x = \pi - a + 2k\pi$, avec $k \in \mathbb{Z}$.

On ne garde ensuite que les solutions de l'intervalle demandé.

> **Exemple.** Résoudre $\cos x = \dfrac{1}{2}$ sur $]-\pi\,;\pi]$ : $\dfrac{1}{2} = \cos\dfrac{\pi}{3}$, donc $S = \left\{-\dfrac{\pi}{3}\,;\dfrac{\pi}{3}\right\}$.

## 7. Fonctions cosinus et sinus

**Définition.** La fonction **cosinus** est $x \mapsto \cos x$ et la fonction **sinus** est $x \mapsto \sin x$, définies sur $\mathbb{R}$.

**Périodicité.** Pour tout réel $x$, $\cos(x + 2\pi) = \cos x$ et $\sin(x + 2\pi) = \sin x$ : ces fonctions sont **périodiques de période $2\pi$**. Leurs courbes sont invariantes par la translation de vecteur $2\pi\,\vec{\imath}$.

**Parité.** Pour tout réel $x$ :

- $\cos(-x) = \cos x$ : la fonction cosinus est **paire**, sa courbe est symétrique par rapport à l'axe des ordonnées ;
- $\sin(-x) = -\sin x$ : la fonction sinus est **impaire**, sa courbe est symétrique par rapport à l'origine.

**Variations sur $[0\,;\pi]$** (lues sur le cercle) : $\cos$ décroît de $1$ à $-1$ ; $\sin$ croît de $0$ à $1$ sur $\left[0\,;\dfrac{\pi}{2}\right]$, puis décroît de $1$ à $0$ sur $\left[\dfrac{\pi}{2}\,;\pi\right]$.

**Courbes.** Ce sont des **sinusoïdes**, qui oscillent entre $-1$ et $1$. Comme $\cos x = \sin\left(x + \dfrac{\pi}{2}\right)$, la courbe de cosinus se déduit de celle de sinus par la translation de vecteur $-\dfrac{\pi}{2}\vec{\imath}$.

## 8. Algorithme : méthode d'Archimède

Archimède approche $\pi$ par le demi-périmètre de polygones réguliers inscrits dans un cercle de rayon $1$. Le côté $c_n$ du polygone à $n$ côtés vérifie $c_6 = 1$ et $c_{2n} = \sqrt{2 - \sqrt{4 - c_n^2} }$.

```python
from math import sqrt

def archimede(etapes):
    n, c = 6, 1.0
    for k in range(etapes):
        c = sqrt(2 - sqrt(4 - c**2))
        n = 2 * n
    return n, n * c / 2      # demi-périmètre, proche de pi

print(archimede(5))   # (192, 3.14145...)
```

# Exercices

### Exercice 1 · ★☆☆☆☆

1. Convertir en radians : $45°$, $150°$, $240°$, $330°$.
2. Convertir en degrés : $\dfrac{\pi}{5}$, $\dfrac{5\pi}{4}$, $\dfrac{11\pi}{6}$.

<details><summary>Corrigé</summary>

1. On multiplie par $\dfrac{\pi}{180}$ : $45° = \dfrac{\pi}{4}$, $150° = \dfrac{5\pi}{6}$, $240° = \dfrac{4\pi}{3}$, $330° = \dfrac{11\pi}{6}$.
2. On multiplie par $\dfrac{180}{\pi}$ : $\dfrac{\pi}{5} = 36°$, $\dfrac{5\pi}{4} = 225°$, $\dfrac{11\pi}{6} = 330°$.

</details>

### Exercice 2 · ★★☆☆☆

Pour chaque réel, trouver le réel de $]-\pi\,;\pi]$ qui a la même image sur le cercle trigonométrique, puis placer le point.

- a) $\dfrac{13\pi}{6}$
- b) $\dfrac{9\pi}{4}$
- c) $-\dfrac{5\pi}{3}$
- d) $\dfrac{23\pi}{3}$

<details><summary>Corrigé</summary>

a) $\dfrac{13\pi}{6} = \dfrac{\pi}{6} + 2\pi$ : même image que $\dfrac{\pi}{6}$.

b) $\dfrac{9\pi}{4} = \dfrac{\pi}{4} + 2\pi$ : même image que $\dfrac{\pi}{4}$.

c) $-\dfrac{5\pi}{3} = \dfrac{\pi}{3} - 2\pi$ : même image que $\dfrac{\pi}{3}$.

d) $\dfrac{23\pi}{3} = -\dfrac{\pi}{3} + 8\pi$ : même image que $-\dfrac{\pi}{3}$ (quatre tours complets).

</details>

### Exercice 3 · ★★☆☆☆

Donner la valeur exacte de :

- a) $\cos\dfrac{3\pi}{4}$
- b) $\sin\dfrac{5\pi}{6}$
- c) $\cos\dfrac{4\pi}{3}$
- d) $\sin\left(-\dfrac{\pi}{3}\right)$
- e) $\cos\dfrac{11\pi}{6}$

<details><summary>Corrigé</summary>

a) $\cos\left(\pi - \dfrac{\pi}{4}\right) = -\cos\dfrac{\pi}{4} = -\dfrac{\sqrt{2} }{2}$.

b) $\sin\left(\pi - \dfrac{\pi}{6}\right) = \sin\dfrac{\pi}{6} = \dfrac{1}{2}$.

c) $\cos\left(\pi + \dfrac{\pi}{3}\right) = -\cos\dfrac{\pi}{3} = -\dfrac{1}{2}$.

d) $\sin\left(-\dfrac{\pi}{3}\right) = -\sin\dfrac{\pi}{3} = -\dfrac{\sqrt{3} }{2}$.

e) $\dfrac{11\pi}{6} = -\dfrac{\pi}{6} + 2\pi$, donc $\cos\dfrac{11\pi}{6} = \cos\dfrac{\pi}{6} = \dfrac{\sqrt{3} }{2}$.

</details>

### Exercice 4 · ★★★☆☆

Soit $x \in \left]\dfrac{\pi}{2}\,;\pi\right[$ tel que $\sin x = \dfrac{3}{5}$.

1. Calculer $\cos x$.
2. Calculer $\cos(\pi - x)$, $\sin(\pi + x)$ et $\cos\left(\dfrac{\pi}{2} - x\right)$.

<details><summary>Corrigé</summary>

1. $\cos^2 x = 1 - \dfrac{9}{25} = \dfrac{16}{25}$. Sur $\left]\dfrac{\pi}{2}\,;\pi\right[$, le cosinus est négatif : $\cos x = -\dfrac{4}{5}$.
2. $\cos(\pi - x) = -\cos x = \dfrac{4}{5}$ ; $\sin(\pi + x) = -\sin x = -\dfrac{3}{5}$ ; $\cos\left(\dfrac{\pi}{2} - x\right) = \sin x = \dfrac{3}{5}$.

</details>

### Exercice 5 · ★★★☆☆

Résoudre les équations sur l'intervalle indiqué.

- a) $\cos x = -\dfrac{\sqrt{2} }{2}$ sur $]-\pi\,;\pi]$
- b) $\sin x = -\dfrac{1}{2}$ sur $[0\,;2\pi[$
- c) $2\cos x - \sqrt{3} = 0$ sur $[0\,;2\pi[$

<details><summary>Corrigé</summary>

a) $-\dfrac{\sqrt{2} }{2} = \cos\dfrac{3\pi}{4}$. Solutions $\pm\dfrac{3\pi}{4}$ : $S = \left\{-\dfrac{3\pi}{4}\,;\dfrac{3\pi}{4}\right\}$.

b) $-\dfrac{1}{2} = \sin\left(-\dfrac{\pi}{6}\right)$. Solutions $-\dfrac{\pi}{6} + 2k\pi$ ou $\pi + \dfrac{\pi}{6} + 2k\pi$. Dans $[0\,;2\pi[$ : $S = \left\{\dfrac{7\pi}{6}\,;\dfrac{11\pi}{6}\right\}$.

c) $\cos x = \dfrac{\sqrt{3} }{2} = \cos\dfrac{\pi}{6}$. Solutions $\pm\dfrac{\pi}{6} + 2k\pi$. Dans $[0\,;2\pi[$ : $S = \left\{\dfrac{\pi}{6}\,;\dfrac{11\pi}{6}\right\}$.

</details>

### Exercice 6 · ★★★★☆

Soit $f(x) = \sin(2x)$ définie sur $\mathbb{R}$.

1. Montrer que $f$ est périodique de période $\pi$.
2. Étudier la parité de $f$ et interpréter graphiquement.
3. Résoudre $f(x) = 0$ sur $[0\,;\pi]$, puis calculer $f\left(\dfrac{\pi}{4}\right)$ et $f\left(\dfrac{3\pi}{4}\right)$.

<details><summary>Corrigé</summary>

1. $f(x + \pi) = \sin(2x + 2\pi) = \sin(2x) = f(x)$ pour tout réel $x$.
2. $f(-x) = \sin(-2x) = -\sin(2x) = -f(x)$ : $f$ est impaire, sa courbe est symétrique par rapport à l'origine.
3. $\sin X = 0 \iff X = k\pi$, donc $2x = k\pi$, $x = \dfrac{k\pi}{2}$. Dans $[0\,;\pi]$ : $S = \left\{0\,;\dfrac{\pi}{2}\,;\pi\right\}$. Puis $f\left(\dfrac{\pi}{4}\right) = \sin\dfrac{\pi}{2} = 1$ et $f\left(\dfrac{3\pi}{4}\right) = \sin\dfrac{3\pi}{2} = -1$.

</details>

### Exercice 7 · ★★★★★

1. Résoudre l'équation $2X^2 + X - 1 = 0$.
2. En déduire les solutions sur $]-\pi\,;\pi]$ de l'équation $2\cos^2 x + \cos x - 1 = 0$.
3. Résoudre sur $]-\pi\,;\pi]$ l'inéquation $\cos x \geq \dfrac{1}{2}$ (lecture du cercle).

<details><summary>Corrigé</summary>

1. $\Delta = 1 + 8 = 9$, $X_1 = \dfrac{-1 - 3}{4} = -1$, $X_2 = \dfrac{-1 + 3}{4} = \dfrac{1}{2}$.
2. On pose $X = \cos x$ : $\cos x = -1$ ou $\cos x = \dfrac{1}{2}$.
   - $\cos x = -1$ : $x = \pi$.
   - $\cos x = \dfrac{1}{2}$ : $x = \dfrac{\pi}{3}$ ou $x = -\dfrac{\pi}{3}$.
   
   $S = \left\{-\dfrac{\pi}{3}\,;\dfrac{\pi}{3}\,;\pi\right\}$.
3. Les points du cercle d'abscisse au moins $\dfrac{1}{2}$ sont ceux de l'arc situé à droite de la droite $x = \dfrac{1}{2}$, entre les images de $-\dfrac{\pi}{3}$ et $\dfrac{\pi}{3}$ : $S = \left[-\dfrac{\pi}{3}\,;\dfrac{\pi}{3}\right]$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $120°$ en radians <details><summary>Réponse</summary>$\dfrac{2\pi}{3}$</details>
2. $\dfrac{\pi}{9}$ rad en degrés <details><summary>Réponse</summary>$20°$</details>
3. $\cos\dfrac{\pi}{6}$ <details><summary>Réponse</summary>$\dfrac{\sqrt{3} }{2}$</details>
4. $\sin\dfrac{3\pi}{2}$ <details><summary>Réponse</summary>$-1$</details>
5. $\cos\pi$ <details><summary>Réponse</summary>$-1$</details>
6. $\sin\dfrac{2\pi}{3}$ <details><summary>Réponse</summary>$\dfrac{\sqrt{3} }{2}$</details>
7. $\cos\left(-\dfrac{\pi}{4}\right)$ <details><summary>Réponse</summary>$\dfrac{\sqrt{2} }{2}$</details>
8. Réel de $]-\pi\,;\pi]$ de même image que $\dfrac{7\pi}{4}$ <details><summary>Réponse</summary>$-\dfrac{\pi}{4}$</details>
9. $\cos^2(1{,}3) + \sin^2(1{,}3)$ <details><summary>Réponse</summary>$1$</details>
10. La fonction sinus est-elle paire ou impaire ? <details><summary>Réponse</summary>Impaire : $\sin(-x) = -\sin x$</details>
11. Période des fonctions cosinus et sinus <details><summary>Réponse</summary>$2\pi$</details>
12. Solutions de $\sin x = 1$ sur $[0\,;2\pi[$ <details><summary>Réponse</summary>$\dfrac{\pi}{2}$ seulement</details>

# Fiches méthodes

## Placer l'image d'un réel sur le cercle

1. Écrire le réel sous la forme $x_0 + 2k\pi$ avec $x_0 \in ]-\pi\,;\pi]$ (par exemple $2\pi = \dfrac{12\pi}{6}$).
2. Repérer $x_0$ comme fraction de demi-tour ($\dfrac{\pi}{2}$ : quart de tour).
3. Tourner dans le sens direct si $x_0 > 0$, indirect si $x_0 < 0$, à partir du point $I(1\,;0)$.

## Calculer un cosinus ou un sinus avec les angles associés

1. Ramener le réel dans $]-\pi\,;\pi]$ par périodicité.
2. L'écrire sous la forme $-a$, $\pi - a$, $\pi + a$ ou $\dfrac{\pi}{2} \pm a$ avec $a$ remarquable ($\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{3}$).
3. Appliquer la symétrie correspondante (tableau des angles associés).
4. Contrôler le **signe** en regardant le quadrant où se trouve le point sur le cercle.

## Résoudre $\cos x = k$ ou $\sin x = k$ sur un intervalle

1. Vérifier que $-1 \leq k \leq 1$ (sinon aucune solution).
2. Trouver un réel remarquable $a$ tel que $\cos a = k$ (ou $\sin a = k$).
3. Écrire les deux familles : $\pm a + 2k\pi$ pour le cosinus ; $a + 2k\pi$ et $\pi - a + 2k\pi$ pour le sinus.
4. Ne garder que les valeurs de l'intervalle demandé et vérifier sur le cercle (en général deux points, un seul si $k = \pm 1$).

