# Cours

## 1. Le plan complexe

Le plan est muni d'un repère orthonormé direct $(O\,;\vec{u}, \vec{v})$.

- Au complexe $z = a + ib$ on associe le point $M(a\,;b)$, son **image** ; $z$ est l'**affixe** de $M$. De même, $z$ est l'affixe du vecteur $\vec{w}\,(a\,;b)$.
- L'axe des abscisses porte les réels, l'axe des ordonnées les imaginaires purs.
- Affixe de $\overrightarrow{AB}$ : $z_B - z_A$. Affixe du milieu de $[AB]$ : $\dfrac{z_A + z_B}{2}$.
- L'image de $\overline{z}$ est la symétrique de $M$ par rapport à l'axe des abscisses ; celle de $-z$ est la symétrique par rapport à $O$.

## 2. Module

Le **module** de $z = a + ib$ est le réel positif $|z| = \sqrt{a^2 + b^2}$. C'est la distance $OM$.

- $AB = |z_B - z_A|$.
- $|z|^2 = z\overline{z}$ (car $z\overline{z} = a^2 + b^2$).
- $|zz'| = |z| \times |z'|$, $\left|\dfrac{1}{z}\right| = \dfrac{1}{|z|}$, $|z^n| = |z|^n$, $|\overline{z}| = |-z| = |z|$.
- **Inégalité triangulaire** : $|z + z'| \leq |z| + |z'|$.

*Démonstration (module d'un produit).* $|zz'|^2 = zz'\,\overline{zz'} = z\overline{z}\,z'\overline{z'} = |z|^2|z'|^2$, et les modules sont positifs. Par récurrence, $|z^n| = |z|^n$.

> **Exemple.** $|3 + 4i| = 5$ ; $|(3 + 4i)(1 - i)| = 5\sqrt{2}$.

L'ensemble $\mathbb{U}$ des complexes de module $1$ (le cercle trigonométrique) est **stable** par produit et par passage à l'inverse.

## 3. Arguments

Pour $z \neq 0$ d'image $M$, un **argument** de $z$ est une mesure $\theta$ de l'angle orienté $(\vec{u}, \overrightarrow{OM})$. Il est défini à $2\pi$ près : on écrit $\arg(z) = \theta\ [2\pi]$.

- $z$ réel strictement positif : $\arg z = 0$ ; réel strictement négatif : $\pi$ ; $bi$ avec $b > 0$ : $\frac{\pi}{2}$.
- $\arg(\overline{z}) = -\arg(z)$ ; $\arg(-z) = \arg(z) + \pi$.

## 4. Forme trigonométrique

Tout complexe non nul s'écrit $z = r(\cos\theta + i\sin\theta)$ avec $r = |z|$ et $\theta = \arg(z)$. On a $\cos\theta = \dfrac{a}{r}$ et $\sin\theta = \dfrac{b}{r}$.

> **Exemple.** $z = 1 + i\sqrt{3}$ : $r = \sqrt{1 + 3} = 2$, $\cos\theta = \frac{1}{2}$, $\sin\theta = \frac{\sqrt{3}}{2}$, donc $\theta = \frac{\pi}{3}$ et $z = 2\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)$.

**Propriétés des arguments** ($z$, $z'$ non nuls) : $\arg(zz') = \arg z + \arg z'$, $\arg\left(\dfrac{z}{z'}\right) = \arg z - \arg z'$, $\arg(z^n) = n\arg z$ (à $2\pi$ près).

## 5. Ensembles de points

- $|z - z_A| = r$ ($r > 0$) : cercle de centre $A$ et de rayon $r$.
- $|z - z_A| = |z - z_B|$ : médiatrice de $[AB]$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Calculer le module de $3 + 4i$, $-2i$, $1 - i$, puis de $(3 + 4i)(1 - i)$.

<details><summary>Corrigé</summary>

$|3 + 4i| = 5$ ; $|-2i| = 2$ ; $|1 - i| = \sqrt{2}$ ; $|(3 + 4i)(1 - i)| = 5\sqrt{2}$ (module d'un produit).

</details>

### Exercice 2 · ★★☆☆☆

Donner le module et un argument, puis la forme trigonométrique, de : $-\sqrt{3} + i$, $-5$, $3i$, $1 - i$.

<details><summary>Corrigé</summary>

- $-\sqrt{3} + i$ : $r = 2$, $\cos\theta = -\frac{\sqrt{3}}{2}$, $\sin\theta = \frac{1}{2}$, donc $\theta = \frac{5\pi}{6}$.
- $-5$ : $r = 5$, $\theta = \pi$.
- $3i$ : $r = 3$, $\theta = \frac{\pi}{2}$.
- $1 - i$ : $r = \sqrt{2}$, $\theta = -\frac{\pi}{4}$, et $1 - i = \sqrt{2}\left(\cos\left(-\frac{\pi}{4}\right) + i\sin\left(-\frac{\pi}{4}\right)\right)$.

</details>

### Exercice 3 · ★★☆☆☆

On donne $A(1 + 2i)$, $B(4 + 6i)$ et $C(5 - i)$. Calculer $AB$, $AC$ et $BC$. Quelle est la nature du triangle $ABC$ ?

<details><summary>Corrigé</summary>

$AB = |3 + 4i| = 5$, $AC = |4 - 3i| = 5$, $BC = |1 - 7i| = \sqrt{50} = 5\sqrt{2}$.

$AB = AC$ et $AB^2 + AC^2 = 50 = BC^2$ : le triangle est **rectangle isocèle en $A$**.

</details>

### Exercice 4 · ★★★☆☆

Déterminer et représenter l'ensemble des points $M$ d'affixe $z$ tels que :

1. $|z - 2 + i| = 3$ ;
2. $|z - 1| = |z + i|$.

<details><summary>Corrigé</summary>

1. $|z - (2 - i)| = 3$ : cercle de centre $\Omega(2 - i)$ et de rayon $3$.
2. Avec $A(1)$ et $B(-i)$ : $AM = BM$, c'est la médiatrice de $[AB]$. Par le calcul, avec $z = x + iy$ : $(x - 1)^2 + y^2 = x^2 + (y + 1)^2 \iff -2x = 2y \iff y = -x$.

</details>

### Exercice 5 · ★★★★☆

Soit $z = 1 + i$.

1. Déterminer le module et un argument de $z$.
2. En déduire $z^6$ et $z^8$ sous forme algébrique.
3. Pour quels entiers naturels $n$ le nombre $z^n$ est-il réel ?

<details><summary>Corrigé</summary>

1. $|z| = \sqrt{2}$ et $\arg z = \frac{\pi}{4}$.
2. $|z^6| = (\sqrt{2})^6 = 8$ et $\arg(z^6) = \frac{6\pi}{4} = \frac{3\pi}{2}$, donc $z^6 = -8i$. $|z^8| = 16$ et $\arg(z^8) = 2\pi$, donc $z^8 = 16$.
3. $z^n$ est réel $\iff \frac{n\pi}{4} \equiv 0\ [\pi] \iff n$ est un multiple de $4$.

</details>

### Exercice 6 · ★★★★★

On définit la suite de complexes $z_0 = 4$ et $z_{n+1} = \dfrac{1 + i}{2}\,z_n$. On note $M_n$ l'image de $z_n$.

1. Calculer le module et un argument de $\dfrac{1 + i}{2}$.
2. Exprimer $|z_n|$ et un argument de $z_n$ en fonction de $n$.
3. Déterminer le plus petit entier $n$ tel que $OM_n < 0{,}01$.
4. Décrire l'allure des points $M_n$.

<details><summary>Corrigé</summary>

1. $\left|\dfrac{1 + i}{2}\right| = \dfrac{\sqrt{2}}{2}$ et un argument est $\dfrac{\pi}{4}$.
2. Par récurrence, $|z_n| = 4\left(\dfrac{\sqrt{2}}{2}\right)^n$ et $\arg(z_n) = \dfrac{n\pi}{4}$.
3. $4\left(\dfrac{\sqrt{2}}{2}\right)^n < 0{,}01 \iff n\ln\dfrac{\sqrt{2}}{2} < \ln 0{,}0025 \iff n > \dfrac{\ln 0{,}0025}{\ln(\sqrt{2}/2)} \approx 17{,}3$ (on divise par un nombre négatif). Donc $n = 18$.
4. À chaque étape, on tourne de $\frac{\pi}{4}$ autour de $O$ et la distance à $O$ est multipliée par $\frac{\sqrt{2}}{2}$ : les points forment une **spirale** qui s'enroule vers $O$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $|4 - 3i|$ <details><summary>Réponse</summary>$5$</details>
2. $|-7|$ et $|7i|$ <details><summary>Réponse</summary>$7$ et $7$</details>
3. Un argument de $-2$ <details><summary>Réponse</summary>$\pi$</details>
4. Un argument de $-3i$ <details><summary>Réponse</summary>$-\dfrac{\pi}{2}$</details>
5. Un argument de $1 + i$ <details><summary>Réponse</summary>$\dfrac{\pi}{4}$</details>
6. $|z| = 3$ : $|z^2|$ et $\left|\dfrac{1}{z}\right|$ <details><summary>Réponse</summary>$9$ et $\dfrac{1}{3}$</details>
7. $\arg z = \frac{\pi}{6}$ : un argument de $\overline{z}$ et de $z^3$ <details><summary>Réponse</summary>$-\dfrac{\pi}{6}$ et $\dfrac{\pi}{2}$</details>
8. Affixe du vecteur $\overrightarrow{AB}$ avec $A(1 + i)$, $B(3 - 2i)$ <details><summary>Réponse</summary>$2 - 3i$</details>
9. Affixe du milieu de $[AB]$ avec $A(1 + i)$, $B(3 - 3i)$ <details><summary>Réponse</summary>$2 - i$</details>
10. $z\overline{z}$ avec $|z| = 4$ <details><summary>Réponse</summary>$16$</details>
11. $2\left(\cos\frac{\pi}{2} + i\sin\frac{\pi}{2}\right)$ sous forme algébrique <details><summary>Réponse</summary>$2i$</details>
12. Ensemble des points tels que $|z| = 1$ <details><summary>Réponse</summary>Cercle de centre $O$ et de rayon $1$</details>

# Fiches méthodes

## Trouver la forme trigonométrique de $a + ib$

1. Calculer $r = \sqrt{a^2 + b^2}$.
2. Calculer $\cos\theta = \dfrac{a}{r}$ et $\sin\theta = \dfrac{b}{r}$.
3. Reconnaître l'angle sur le cercle trigonométrique (valeurs remarquables), en tenant compte des **deux** signes.
4. Écrire $z = r(\cos\theta + i\sin\theta)$.

**Astuce** : mettre $r$ en facteur dans $a + ib$ fait apparaître directement $\cos\theta + i\sin\theta$.

## Calculer une distance, montrer une nature de triangle

$AB = |z_B - z_A|$. Comparer les longueurs (isocèle, équilatéral) et utiliser la réciproque de Pythagore (rectangle).

## Déterminer un ensemble de points

- Reconnaître une forme $|z - z_A| = r$ (cercle) ou $|z - z_A| = |z - z_B|$ (médiatrice), en écrivant $z + 2 = z - (-2)$.
- Sinon, poser $z = x + iy$, élever au carré les modules, simplifier et reconnaître une équation de droite ou de cercle.

## Calculer une grande puissance

Passer par le module et l'argument : $|z^n| = |z|^n$ et $\arg(z^n) = n\arg z$, puis revenir à la forme algébrique.
