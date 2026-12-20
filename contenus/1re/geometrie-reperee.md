# Cours

Dans tout le chapitre, le plan est muni d'un **repère orthonormé** $(O\,;\vec{\imath}, \vec{\jmath})$. On utilise le produit scalaire : $\vec{u}\,(x\,;y) \cdot \vec{v}\,(x'\,;y') = xx' + yy'$.

## 1. Vecteur normal à une droite

**Définition.** Un **vecteur normal** à une droite $d$ est un vecteur non nul $\vec{n}$ orthogonal à un vecteur directeur de $d$.

**Théorème.** Soit $A$ un point et $\vec{n}$ un vecteur non nul. L'ensemble des points $M$ tels que $\overrightarrow{AM} \cdot \vec{n} = 0$ est la droite passant par $A$ de vecteur normal $\vec{n}$.

**Théorème.**
- Une droite de vecteur normal $\vec{n}\,(a\,;b)$ a une équation de la forme $ax + by + c = 0$.
- Réciproquement, la droite d'équation $ax + by + c = 0$ (avec $(a\,;b) \neq (0\,;0)$) admet $\vec{n}\,(a\,;b)$ comme **vecteur normal** et $\vec{u}\,(-b\,;a)$ comme **vecteur directeur**.

*Démonstration.* Soit $A(x_A\,;y_A)$ sur $d$ et $M(x\,;y)$. $M \in d \iff \overrightarrow{AM} \cdot \vec{n} = 0 \iff a(x - x_A) + b(y - y_A) = 0 \iff ax + by + c = 0$ avec $c = -ax_A - by_A$. Enfin $\vec{n} \cdot \vec{u} = a \times (-b) + b \times a = 0$.

> **Exemple.** Droite passant par $A(2\,;-1)$ de vecteur normal $\vec{n}\,(3\,;4)$ : $3(x - 2) + 4(y + 1) = 0$, soit $3x + 4y - 2 = 0$. Un vecteur directeur est $(-4\,;3)$.

**Droites perpendiculaires.** Deux droites sont perpendiculaires si et seulement si leurs vecteurs normaux sont orthogonaux (ou : le vecteur normal de l'une est directeur de l'autre).

## 2. Projeté orthogonal d'un point sur une droite, distance

**Définition.** Le **projeté orthogonal** de $A$ sur $d$ est le point $H$ de $d$ tel que $\overrightarrow{AH}$ soit colinéaire à un vecteur normal $\vec{n}$ de $d$. La **distance de $A$ à $d$** est la longueur $AH$ : c'est la plus courte distance entre $A$ et un point de $d$ (Pythagore : pour $M \in d$, $AM^2 = AH^2 + HM^2 \geq AH^2$).

**Méthode.** On écrit $H(x_A + ta\,;y_A + tb)$ (car $\overrightarrow{AH} = t\vec{n}$), puis on traduit $H \in d$ pour trouver $t$.

> **Exemple.** $d : 3x + 4y - 2 = 0$ et $A(5\,;3)$. $H(5 + 3t\,;3 + 4t)$ et $3(5 + 3t) + 4(3 + 4t) - 2 = 0 \iff 25 + 25t = 0 \iff t = -1$. Donc $H(2\,;-1)$ et $AH = \sqrt{3^2 + 4^2} = 5$.

*Remarque.* On peut vérifier avec la formule $AH = \dfrac{|ax_A + by_A + c|}{\sqrt{a^2 + b^2} }$ : $\dfrac{|15 + 12 - 2|}{5} = 5$.

## 3. Équation d'un cercle

**Théorème.** Le cercle $\mathcal{C}$ de centre $\Omega(a\,;b)$ et de rayon $r > 0$ a pour équation

$$(x - a)^2 + (y - b)^2 = r^2.$$

*Démonstration.* $M(x\,;y) \in \mathcal{C} \iff \Omega M = r \iff \Omega M^2 = r^2 \iff (x - a)^2 + (y - b)^2 = r^2$ (car $\Omega M \geq 0$).

**Reconnaître un cercle.** Une équation $x^2 + y^2 + \alpha x + \beta y + \gamma = 0$ se met, par **forme canonique**, sous la forme $(x - a)^2 + (y - b)^2 = k$ : si $k > 0$, c'est un cercle de rayon $\sqrt{k}$ ; si $k = 0$, le point $\Omega$ ; si $k < 0$, l'ensemble vide.

> **Exemple.** $x^2 + y^2 - 4x + 6y - 3 = 0 \iff (x - 2)^2 - 4 + (y + 3)^2 - 9 - 3 = 0 \iff (x - 2)^2 + (y + 3)^2 = 16$ : cercle de centre $\Omega(2\,;-3)$ et de rayon $4$.

**Cercle de diamètre $[AB]$.** C'est l'ensemble des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$, ce qui donne directement une équation : $(x - x_A)(x - x_B) + (y - y_A)(y - y_B) = 0$.

**Tangente à un cercle.** La tangente au cercle de centre $\Omega$ en un point $A$ du cercle est la droite passant par $A$ de vecteur normal $\overrightarrow{\Omega A}$.

## 4. Parabole $y = ax^2 + bx + c$

Soit $f(x) = ax^2 + bx + c$ avec $a \neq 0$. Sa courbe est une **parabole**.

**Théorème.** En écrivant la forme canonique $f(x) = a(x - \alpha)^2 + \beta$ avec $\alpha = -\dfrac{b}{2a}$ et $\beta = f(\alpha)$ :
- le **sommet** de la parabole est $S(\alpha\,;\beta)$ ;
- la droite d'équation $x = \alpha$ est l'**axe de symétrie** ;
- si $a > 0$, la parabole est « tournée vers le haut » ($\beta$ est le minimum) ; si $a < 0$, vers le bas ($\beta$ est le maximum).

*Justification de la symétrie.* Pour tout réel $h$ : $f(\alpha + h) = ah^2 + \beta = f(\alpha - h)$. Les points d'abscisses $\alpha + h$ et $\alpha - h$ ont même ordonnée : ils sont symétriques par rapport à la droite $x = \alpha$.

> **Exemple.** $y = 2x^2 - 8x + 3$ : $\alpha = -\dfrac{-8}{4} = 2$ et $\beta = 8 - 16 + 3 = -5$. Sommet $S(2\,;-5)$, axe $x = 2$, et $y = 2(x - 2)^2 - 5$.

**Intersection avec une droite parallèle à un axe.** Avec la droite $y = k$, on résout $ax^2 + bx + c = k$ ; avec la droite $x = k$, le point d'intersection est unique : $(k\,;f(k))$.

## 5. Algorithme : projeté orthogonal

```python
def projete(a, b, c, xA, yA):
    # projeté de A sur la droite ax + by + c = 0
    t = -(a*xA + b*yA + c) / (a**2 + b**2)
    return (xA + t*a, yA + t*b)

print(projete(3, 4, -2, 5, 3))   # (2.0, -1.0)
```

# Exercices

### Exercice 1 · ★☆☆☆☆

1. Déterminer une équation cartésienne de la droite $d$ passant par $A(1\,;-2)$ et de vecteur normal $\vec{n}\,(2\,;5)$.
2. Donner un vecteur directeur de $d$. Le point $B(-4\,;0)$ appartient-il à $d$ ?

<details><summary>Corrigé</summary>

1. $M(x\,;y) \in d \iff 2(x - 1) + 5(y + 2) = 0 \iff 2x + 5y + 8 = 0$.
2. Un vecteur directeur est $(-5\,;2)$. Pour $B$ : $2 \times (-4) + 5 \times 0 + 8 = 0$, donc $B \in d$.

</details>

### Exercice 2 · ★★☆☆☆

Soit $d : x - 3y + 4 = 0$. Déterminer une équation de la droite $d'$ perpendiculaire à $d$ passant par $A(2\,;1)$.

<details><summary>Corrigé</summary>

Un vecteur normal de $d$ est $(1\,;-3)$ ; c'est un vecteur **directeur** de $d'$. Un vecteur normal de $d'$ est donc $(3\,;1)$ (orthogonal à $(1\,;-3)$ : $3 - 3 = 0$).

$d' : 3(x - 2) + 1 \times (y - 1) = 0$, soit $3x + y - 7 = 0$.

</details>

### Exercice 3 · ★★☆☆☆

1. Déterminer une équation du cercle $\mathcal{C}$ de centre $\Omega(-1\,;2)$ et de rayon $3$, puis la développer.
2. Le point $A(2\,;2)$ appartient-il à $\mathcal{C}$ ? Et le point $B(1\,;4)$ ?

<details><summary>Corrigé</summary>

1. $(x + 1)^2 + (y - 2)^2 = 9$, soit $x^2 + y^2 + 2x - 4y - 4 = 0$.
2. $A$ : $(2 + 1)^2 + (2 - 2)^2 = 9$, donc $A \in \mathcal{C}$. $B$ : $(1 + 1)^2 + (4 - 2)^2 = 8 \neq 9$, donc $B \notin \mathcal{C}$.

</details>

### Exercice 4 · ★★★☆☆

Déterminer la nature de l'ensemble des points $M(x\,;y)$ vérifiant chaque équation.

1. $x^2 + y^2 - 6x + 2y + 1 = 0$
2. $x^2 + y^2 + 4x + 5 = 0$

<details><summary>Corrigé</summary>

1. $(x - 3)^2 - 9 + (y + 1)^2 - 1 + 1 = 0 \iff (x - 3)^2 + (y + 1)^2 = 9$ : cercle de centre $(3\,;-1)$ et de rayon $3$.
2. $(x + 2)^2 - 4 + y^2 + 5 = 0 \iff (x + 2)^2 + y^2 = -1$ : impossible (une somme de carrés est positive), l'ensemble est **vide**.

</details>

### Exercice 5 · ★★★☆☆

Soit $\mathcal{P}$ la parabole d'équation $y = -x^2 + 4x + 5$.

1. Déterminer son sommet et son axe de symétrie.
2. Déterminer ses points d'intersection avec l'axe des abscisses, puis avec la droite d'équation $y = 5$.

<details><summary>Corrigé</summary>

1. $\alpha = -\dfrac{4}{2 \times (-1)} = 2$ et $\beta = -4 + 8 + 5 = 9$. Sommet $S(2\,;9)$, axe $x = 2$ (et $y = -(x - 2)^2 + 9$).
2. $-x^2 + 4x + 5 = 0$ : $\Delta = 16 + 20 = 36$, racines $x = \dfrac{-4 \pm 6}{-2}$, soit $-1$ et $5$ : points $(-1\,;0)$ et $(5\,;0)$.
   $-x^2 + 4x + 5 = 5 \iff x(4 - x) = 0 \iff x = 0$ ou $x = 4$ : points $(0\,;5)$ et $(4\,;5)$, bien symétriques par rapport à $x = 2$.

</details>

### Exercice 6 · ★★★★☆

Soit $d : 2x - y + 1 = 0$ et $A(4\,;-1)$. Déterminer les coordonnées du projeté orthogonal $H$ de $A$ sur $d$, puis la distance de $A$ à $d$.

<details><summary>Corrigé</summary>

$\vec{n}\,(2\,;-1)$ est normal à $d$. $\overrightarrow{AH} = t\vec{n}$ donne $H(4 + 2t\,;-1 - t)$.

$H \in d \iff 2(4 + 2t) - (-1 - t) + 1 = 0 \iff 10 + 5t = 0 \iff t = -2$. Donc $H(0\,;1)$ (vérification : $0 - 1 + 1 = 0$).

$\overrightarrow{AH}\,(-4\,;2)$ et $AH = \sqrt{16 + 4} = \sqrt{20} = 2\sqrt{5} \approx 4{,}47$.

</details>

### Exercice 7 · ★★★★★

Soit $\mathcal{C}$ le cercle d'équation $(x - 1)^2 + (y + 2)^2 = 25$ et $A(4\,;2)$.

1. Vérifier que $A \in \mathcal{C}$ et déterminer une équation de la tangente $T$ à $\mathcal{C}$ en $A$.
2. Vérifier que la distance du centre $\Omega$ à $T$ est égale au rayon.
3. Déterminer les points d'intersection de $\mathcal{C}$ avec la droite d'équation $y = 1$.

<details><summary>Corrigé</summary>

1. $(4 - 1)^2 + (2 + 2)^2 = 9 + 16 = 25$ : $A \in \mathcal{C}$. Avec $\Omega(1\,;-2)$, $\overrightarrow{\Omega A}\,(3\,;4)$ est normal à $T$ : $3(x - 4) + 4(y - 2) = 0$, soit $T : 3x + 4y - 20 = 0$.
2. Le projeté de $\Omega$ sur $T$ est $A$ (car $\overrightarrow{\Omega A}$ est normal à $T$ et $A \in T$), donc la distance vaut $\Omega A = 5$, le rayon. Vérification : $\dfrac{|3 - 8 - 20|}{\sqrt{9 + 16} } = \dfrac{25}{5} = 5$.
3. $y = 1$ : $(x - 1)^2 + 9 = 25 \iff (x - 1)^2 = 16 \iff x - 1 = 4$ ou $x - 1 = -4$. Points $(5\,;1)$ et $(-3\,;1)$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Un vecteur normal à $2x - 5y + 1 = 0$ <details><summary>Réponse</summary>$(2\,;-5)$</details>
2. Un vecteur directeur de $2x - 5y + 1 = 0$ <details><summary>Réponse</summary>$(5\,;2)$</details>
3. Droite de vecteur normal $(1\,;1)$ passant par $O$ <details><summary>Réponse</summary>$x + y = 0$</details>
4. $x + 2y - 1 = 0$ et $2x - y + 3 = 0$ sont-elles perpendiculaires ? <details><summary>Réponse</summary>Oui : $1 \times 2 + 2 \times (-1) = 0$</details>
5. Équation du cercle de centre $O$ et de rayon $2$ <details><summary>Réponse</summary>$x^2 + y^2 = 4$</details>
6. Centre et rayon de $(x - 3)^2 + (y + 1)^2 = 7$ <details><summary>Réponse</summary>$(3\,;-1)$ et $\sqrt{7}$</details>
7. Centre et rayon de $x^2 + y^2 - 2x = 0$ <details><summary>Réponse</summary>$(1\,;0)$ et $1$</details>
8. Sommet de $y = (x - 1)^2 + 4$ <details><summary>Réponse</summary>$(1\,;4)$</details>
9. Axe de symétrie de $y = x^2 - 6x + 2$ <details><summary>Réponse</summary>$x = 3$</details>
10. Sommet de $y = x^2 + 2x$ <details><summary>Réponse</summary>$(-1\,;-1)$</details>
11. Distance de $O$ à la droite $x = 3$ <details><summary>Réponse</summary>$3$</details>
12. Projeté orthogonal de $A(2\,;5)$ sur l'axe des abscisses <details><summary>Réponse</summary>$(2\,;0)$</details>

# Fiches méthodes

## Déterminer une équation de droite connaissant un point et un vecteur normal

1. Noter $A(x_A\,;y_A)$ le point et $\vec{n}\,(a\,;b)$ le vecteur normal.
2. Écrire $\overrightarrow{AM} \cdot \vec{n} = 0$, soit $a(x - x_A) + b(y - y_A) = 0$.
3. Développer en $ax + by + c = 0$ et vérifier que $A$ satisfait l'équation.
4. Si l'on connaît un **vecteur directeur** $(\alpha\,;\beta)$, un vecteur normal est $(-\beta\,;\alpha)$.

## Déterminer le projeté orthogonal d'un point sur une droite

1. Lire un vecteur normal $\vec{n}\,(a\,;b)$ de $d : ax + by + c = 0$.
2. Écrire $H(x_A + ta\,;y_A + tb)$.
3. Remplacer dans l'équation de $d$ et résoudre en $t$.
4. En déduire $H$, puis la distance $AH = |t|\sqrt{a^2 + b^2}$.

## Reconnaître une équation de cercle

1. Regrouper les termes en $x$ et en $y$.
2. Écrire les formes canoniques : $x^2 - 2ax = (x - a)^2 - a^2$.
3. Isoler les constantes : $(x - a)^2 + (y - b)^2 = k$.
4. Conclure selon le signe de $k$ : cercle de rayon $\sqrt{k}$, point, ou ensemble vide.

## Déterminer le sommet et l'axe d'une parabole

1. Calculer $\alpha = -\dfrac{b}{2a}$.
2. Calculer $\beta = f(\alpha)$.
3. Conclure : sommet $S(\alpha\,;\beta)$, axe d'équation $x = \alpha$ ; orientation donnée par le signe de $a$.
