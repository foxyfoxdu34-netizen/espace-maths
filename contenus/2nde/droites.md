# Cours

Dans tout ce chapitre, le plan est muni d'un repère orthonormé $(O\,;\vec{\imath}, \vec{\jmath})$.

## 1. Vecteur directeur d'une droite

**Définition.** Un **vecteur directeur** d'une droite $d$ est un vecteur non nul $\vec{u}$ dont la direction est celle de $d$ : si $A$ et $B$ sont deux points distincts de $d$, $\overrightarrow{AB}$ est un vecteur directeur de $d$.

**Propriétés.**

- Tout vecteur non nul colinéaire à un vecteur directeur de $d$ est aussi un vecteur directeur de $d$.
- Une droite est entièrement déterminée par un point $A$ et un vecteur directeur $\vec{u}$ : $M \in d \iff \overrightarrow{AM}$ et $\vec{u}$ sont colinéaires.

> **Exemple.** La droite passant par $A(1\,;3)$ et $B(4\,;9)$ a pour vecteur directeur $\overrightarrow{AB}\begin{pmatrix} 3 \\ 6 \end{pmatrix}$, ou encore $\begin{pmatrix} 1 \\ 2 \end{pmatrix}$.

## 2. Équation cartésienne

**Théorème.**

- Toute droite admet une équation de la forme $ax + by + c = 0$, avec $(a\,;b) \neq (0\,;0)$, appelée **équation cartésienne**.
- Réciproquement, pour $(a\,;b) \neq (0\,;0)$, l'ensemble des points $M(x\,;y)$ tels que $ax + by + c = 0$ est une droite, de vecteur directeur $\vec{u}\begin{pmatrix} -b \\ a \end{pmatrix}$.

*Démonstration (avec le déterminant).* Soit $d$ la droite passant par $A(x_A\,;y_A)$ de vecteur directeur $\vec{u}\begin{pmatrix} \alpha \\ \beta \end{pmatrix} \neq \vec{0}$. Pour $M(x\,;y)$ :
$$M \in d \iff \det(\overrightarrow{AM}, \vec{u}) = 0 \iff (x - x_A)\beta - \alpha(y - y_A) = 0 \iff \beta x - \alpha y + (\alpha y_A - \beta x_A) = 0.$$
En posant $a = \beta$, $b = -\alpha$ et $c = \alpha y_A - \beta x_A$, on obtient $ax + by + c = 0$ avec $(a\,;b) \neq (0\,;0)$ puisque $\vec{u} \neq \vec{0}$.

Réciproquement, soit $(a\,;b) \neq (0\,;0)$. On trouve un point $A$ vérifiant l'équation : si $b \neq 0$, $A\left(0\,;-\dfrac{c}{b}\right)$ ; si $b = 0$, alors $a \neq 0$ et $A\left(-\dfrac{c}{a}\,;0\right)$. On a alors $ax_A + by_A + c = 0$, donc
$$ax + by + c = 0 \iff a(x - x_A) + b(y - y_A) = 0 \iff \det\left(\overrightarrow{AM}, \vec{u}\right) = 0 \text{ avec } \vec{u}\begin{pmatrix} -b \\ a \end{pmatrix},$$
car $\det(\overrightarrow{AM}, \vec{u}) = (x - x_A)a - (-b)(y - y_A)$. L'ensemble est donc la droite passant par $A$ de vecteur directeur $\vec{u}$.

**Remarque.** Une droite a une infinité d'équations cartésiennes, toutes proportionnelles : $2x - y + 1 = 0$ et $6x - 3y + 3 = 0$ représentent la même droite.

> **Exemple.** Droite passant par $A(2\,;-1)$ de vecteur directeur $\vec{u}\begin{pmatrix} 3 \\ 4 \end{pmatrix}$ : $\det(\overrightarrow{AM}, \vec{u}) = 4(x - 2) - 3(y + 1) = 0$, soit $4x - 3y - 11 = 0$.

## 3. Équation réduite et pente

**Théorème.**

- Une droite **non parallèle à l'axe des ordonnées** a une unique équation de la forme $y = mx + p$, appelée **équation réduite**. Le réel $m$ est la **pente** (ou **coefficient directeur**), $p$ est l'**ordonnée à l'origine**.
- Une droite **parallèle à l'axe des ordonnées** a une équation de la forme $x = k$ ; elle n'a pas de pente.

En effet, si $b \neq 0$, $ax + by + c = 0 \iff y = -\dfrac{a}{b}x - \dfrac{c}{b}$ ; si $b = 0$, l'équation devient $x = -\dfrac{c}{a}$.

**Propriétés.**

- La droite $y = mx + p$ a pour vecteur directeur $\begin{pmatrix} 1 \\ m \end{pmatrix}$ : quand $x$ augmente de $1$, $y$ augmente de $m$.
- Si $A$ et $B$ sont deux points de la droite avec $x_A \neq x_B$ : $m = \dfrac{y_B - y_A}{x_B - x_A}$.
- Un vecteur directeur $\begin{pmatrix} \alpha \\ \beta \end{pmatrix}$ avec $\alpha \neq 0$ donne la pente $m = \dfrac{\beta}{\alpha}$.

La droite d'équation $y = mx + p$ est la représentation graphique de la fonction affine $x \mapsto mx + p$.

> **Exemple.** $A(1\,;3)$, $B(4\,;9)$ : $m = \dfrac{9 - 3}{4 - 1} = 2$, puis $3 = 2 \times 1 + p$ donne $p = 1$ : $y = 2x + 1$.

## 4. Tracer une droite

- **Équation réduite** $y = mx + p$ : placer le point $(0\,;p)$, puis se déplacer de $1$ vers la droite et de $m$ verticalement (ou de $\alpha$ et $m\alpha$ pour éviter les fractions).
- **Équation cartésienne** : calculer deux points (par exemple les intersections avec les axes, en posant $x = 0$ puis $y = 0$) et les relier.
- **Cas particuliers** : $y = k$ est horizontale, $x = k$ est verticale.

> **Exemple.** $3x + 2y - 6 = 0$ : pour $x = 0$, $y = 3$ ; pour $y = 0$, $x = 2$. On trace la droite passant par $(0\,;3)$ et $(2\,;0)$.

## 5. Parallélisme et alignement

**Propriétés.**

- Deux droites sont **parallèles** si et seulement si leurs vecteurs directeurs sont colinéaires (déterminant nul).
- Deux droites d'équations réduites $y = mx + p$ et $y = m'x + p'$ sont parallèles si et seulement si $m = m'$ ; elles sont confondues si de plus $p = p'$.
- Les droites $ax + by + c = 0$ et $a'x + b'y + c' = 0$ sont parallèles si et seulement si $ab' - a'b = 0$.
- Trois points $A$, $B$, $C$ sont **alignés** si et seulement si $\det(\overrightarrow{AB}, \overrightarrow{AC}) = 0$, ou encore si $C$ vérifie une équation de $(AB)$.

> **Exemple.** $y = 3x - 1$ et $y = 3x + 4$ sont strictement parallèles (même pente, ordonnées à l'origine différentes).

## 6. Systèmes de deux équations à deux inconnues

Un système $\begin{cases} ax + by = c \\ a'x + b'y = c' \end{cases}$ traduit l'intersection de deux droites.

**Propriété.**

- Si $ab' - a'b \neq 0$, les droites sont **sécantes** : le système a une **unique solution**, les coordonnées du point d'intersection.
- Si $ab' - a'b = 0$, les droites sont parallèles : **aucune solution** (strictement parallèles) ou **une infinité** (confondues).

**Méthodes de résolution.**

- **Substitution** : exprimer une inconnue en fonction de l'autre dans une équation et remplacer dans l'autre.
- **Combinaison** : multiplier les équations pour éliminer une inconnue par addition ou soustraction.

> **Exemple.** $\begin{cases} 3x + 2y = 7 \\ 5x - 3y = -1 \end{cases}$ : $3 \times (-3) - 5 \times 2 = -19 \neq 0$, une seule solution. En calculant $3L_1 + 2L_2$ : $19x = 19$, donc $x = 1$ puis $y = 2$. Le point d'intersection est $(1\,;2)$.

## 7. Algorithme : alignement de trois points

On teste si le déterminant de $\overrightarrow{AB}$ et $\overrightarrow{AC}$ est nul (avec des coordonnées entières, pour éviter les erreurs d'arrondi des flottants).

```python
def alignes(xA, yA, xB, yB, xC, yC):
    det = (xB - xA) * (yC - yA) - (xC - xA) * (yB - yA)
    return det == 0

print(alignes(-1, -4, 2, 2, 5, 8))    # True
print(alignes(-1, -4, 2, 2, 10, 17))  # False
```

## 8. Algorithme : équation de la droite passant par deux points

Avec le vecteur directeur $\overrightarrow{AB}\begin{pmatrix} -b \\ a \end{pmatrix}$, on obtient $a = y_B - y_A$, $b = x_A - x_B$, puis $c = -ax_A - by_A$.

```python
def equation_cartesienne(xA, yA, xB, yB):
    a = yB - yA
    b = xA - xB
    c = -a * xA - b * yA
    return a, b, c          # équation ax + by + c = 0

def equation_reduite(xA, yA, xB, yB):
    if xA == xB:
        return "x = " + str(xA)
    m = (yB - yA) / (xB - xA)
    p = yA - m * xA
    return "y = " + str(m) + "x + " + str(p)

print(equation_cartesienne(1, 3, 4, 9))   # (6, -3, 3) : 6x - 3y + 3 = 0
print(equation_reduite(1, 3, 4, 9))       # y = 2.0x + 1.0
```

# Exercices

### Exercice 1 · ★☆☆☆☆ — Lire une équation cartésienne

Soit $d$ la droite d'équation $2x - 3y + 6 = 0$.

1. Les points $A(0\,;2)$, $B(3\,;4)$ et $C(1\,;1)$ appartiennent-ils à $d$ ?
2. Donner un vecteur directeur de $d$, sa pente et son équation réduite.

<details><summary>Corrigé</summary>

1. $A$ : $0 - 6 + 6 = 0$, oui. $B$ : $6 - 12 + 6 = 0$, oui. $C$ : $2 - 3 + 6 = 5 \neq 0$, non.
2. Vecteur directeur $\begin{pmatrix} -b \\ a \end{pmatrix} = \begin{pmatrix} 3 \\ 2 \end{pmatrix}$ (on retrouve $\overrightarrow{AB}$). Pente $\dfrac{2}{3}$. $-3y = -2x - 6 \iff y = \dfrac{2}{3}x + 2$.

</details>

### Exercice 2 · ★☆☆☆☆ — Lire une équation réduite

Pour chaque droite, donner la pente (si elle existe), l'ordonnée à l'origine et un vecteur directeur.

- a) $d_1 : y = -2x + 5$
- b) $d_2 : y = 3$
- c) $d_3 : x = -1$

<details><summary>Corrigé</summary>

a) Pente $-2$, ordonnée à l'origine $5$, vecteur directeur $\begin{pmatrix} 1 \\ -2 \end{pmatrix}$.

b) Droite horizontale : pente $0$, ordonnée à l'origine $3$, vecteur directeur $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$.

c) Droite verticale : pas de pente ni d'équation réduite de la forme $y = mx + p$, vecteur directeur $\begin{pmatrix} 0 \\ 1 \end{pmatrix}$.

</details>

### Exercice 3 · ★★☆☆☆ — Équation à partir de deux points

Déterminer une équation de la droite $(AB)$ dans chaque cas.

- a) $A(1\,;3)$ et $B(4\,;9)$
- b) $A(-2\,;-1)$ et $B(-2\,;5)$
- c) $A(-1\,;4)$ et $B(3\,;2)$

<details><summary>Corrigé</summary>

a) $m = \dfrac{6}{3} = 2$ et $3 = 2 + p$ donc $p = 1$ : $y = 2x + 1$ (soit $2x - y + 1 = 0$).

b) Même abscisse : droite verticale d'équation $x = -2$.

c) $m = \dfrac{2 - 4}{3 - (-1)} = -\dfrac{1}{2}$ et $4 = \dfrac{1}{2} + p$, donc $p = \dfrac{7}{2}$ : $y = -\dfrac{1}{2}x + \dfrac{7}{2}$, soit $x + 2y - 7 = 0$. Contrôle avec $B$ : $3 + 4 - 7 = 0$.

</details>

### Exercice 4 · ★★☆☆☆ — Point et vecteur directeur

Déterminer une équation cartésienne de la droite $d$ passant par $A(2\,;-1)$ et de vecteur directeur $\vec{u}\begin{pmatrix} 3 \\ 4 \end{pmatrix}$, puis son équation réduite.

<details><summary>Corrigé</summary>

$M(x\,;y) \in d \iff \det(\overrightarrow{AM}, \vec{u}) = 0 \iff 4(x - 2) - 3(y + 1) = 0 \iff 4x - 3y - 11 = 0$. Contrôle : $8 + 3 - 11 = 0$.

Équation réduite : $3y = 4x - 11$, soit $y = \dfrac{4}{3}x - \dfrac{11}{3}$.

</details>

### Exercice 5 · ★★☆☆☆ — Point et pente

Déterminer l'équation réduite de la droite passant par $A(-3\,;2)$ et de pente $-\dfrac{1}{2}$, puis préciser si le point $B(5\,;-2)$ lui appartient.

<details><summary>Corrigé</summary>

$y = -\dfrac{1}{2}x + p$ et $2 = -\dfrac{1}{2} \times (-3) + p = \dfrac{3}{2} + p$, donc $p = \dfrac{1}{2}$ : $y = -\dfrac{1}{2}x + \dfrac{1}{2}$.

Pour $x = 5$ : $-\dfrac{5}{2} + \dfrac{1}{2} = -2$. Oui, $B$ appartient à la droite.

</details>

### Exercice 6 · ★★☆☆☆ — Tracer des droites

Tracer dans un même repère $d_1 : y = -x + 3$, $d_2 : 3x + 2y - 6 = 0$ et $d_3 : y = \dfrac{1}{2}x - 1$. Quel point commun ont $d_1$ et $d_2$ ?

<details><summary>Corrigé</summary>

$d_1$ : points $(0\,;3)$ et $(3\,;0)$. $d_2$ : pour $x = 0$, $y = 3$ ; pour $y = 0$, $x = 2$ : points $(0\,;3)$ et $(2\,;0)$. $d_3$ : point $(0\,;-1)$, puis on avance de $2$ et on monte de $1$ : $(2\,;0)$.

$d_1$ et $d_2$ passent toutes deux par $(0\,;3)$ et n'ont pas la même pente ($-1$ et $-\dfrac{3}{2}$) : leur point commun est $(0\,;3)$. (On remarque aussi que $d_2$ et $d_3$ se coupent en $(2\,;0)$.)

</details>

### Exercice 7 · ★★★☆☆ — Alignement de trois points

On donne $A(-1\,;-4)$, $B(2\,;2)$, $C(5\,;8)$ et $D(10\,;17)$.

1. Montrer de deux façons que $A$, $B$, $C$ sont alignés.
2. $D$ est-il sur la droite $(AB)$ ?

<details><summary>Corrigé</summary>

1. Déterminant : $\overrightarrow{AB}\begin{pmatrix} 3 \\ 6 \end{pmatrix}$, $\overrightarrow{AC}\begin{pmatrix} 6 \\ 12 \end{pmatrix}$, $\det = 3 \times 12 - 6 \times 6 = 0$. Équation : pente $\dfrac{6}{3} = 2$, $-4 = -2 + p$ donc $(AB) : y = 2x - 2$, et $2 \times 5 - 2 = 8 = y_C$.
2. $2 \times 10 - 2 = 18 \neq 17$ : $D$ n'est pas sur $(AB)$.

</details>

### Exercice 8 · ★★★☆☆ — Parallèles ou sécantes ?

Étudier la position relative des droites, et donner le point d'intersection éventuel.

- a) $d_1 : 2x - 4y + 1 = 0$ et $d_2 : -x + 2y + 5 = 0$
- b) $d_3 : y = 3x - 1$ et $d_4 : 6x - 2y - 2 = 0$
- c) $d_5 : x + y = 1$ et $d_6 : x - y = 3$

<details><summary>Corrigé</summary>

a) $ab' - a'b = 2 \times 2 - (-1) \times (-4) = 0$ : parallèles. $\left(0\,;\dfrac{1}{4}\right) \in d_1$ mais $0 + \dfrac{1}{2} + 5 \neq 0$ : strictement parallèles.

b) $d_4 : 2y = 6x - 2 \iff y = 3x - 1$ : $d_3$ et $d_4$ sont confondues.

c) $1 \times (-1) - 1 \times 1 = -2 \neq 0$ : sécantes. En additionnant : $2x = 4$, $x = 2$, puis $y = -1$. Intersection $(2\,;-1)$.

</details>

### Exercice 9 · ★★★☆☆ — Systèmes

Résoudre :

- a) $\begin{cases} 3x + 2y = 7 \\ 5x - 3y = -1 \end{cases}$
- b) $\begin{cases} 2x - y = 4 \\ -4x + 2y = 1 \end{cases}$
- c) $\begin{cases} y = 2x - 3 \\ 3x + y = 7 \end{cases}$

<details><summary>Corrigé</summary>

a) $3L_1 + 2L_2$ : $9x + 10x = 21 - 2$, soit $19x = 19$, $x = 1$, puis $2y = 7 - 3$ et $y = 2$. $S = \{(1\,;2)\}$.

b) $ab' - a'b = 2 \times 2 - (-4) \times (-1) = 0$. En calculant $2L_1 + L_2$ : $0 = 9$, impossible. $S = \varnothing$ (droites strictement parallèles).

c) Substitution : $3x + 2x - 3 = 7$, $5x = 10$, $x = 2$, $y = 1$. $S = \{(2\,;1)\}$.

</details>

### Exercice 10 · ★★★☆☆ — Mise en équation

Trois cahiers et deux stylos coûtent $7{,}30$ €. Deux cahiers et cinq stylos coûtent $7{,}80$ €. Déterminer le prix d'un cahier et celui d'un stylo.

<details><summary>Corrigé</summary>

Avec $c$ le prix d'un cahier et $s$ celui d'un stylo : $\begin{cases} 3c + 2s = 7{,}30 \\ 2c + 5s = 7{,}80 \end{cases}$.

$2L_1$ : $6c + 4s = 14{,}60$ et $3L_2$ : $6c + 15s = 23{,}40$. Par différence, $11s = 8{,}80$, d'où $s = 0{,}80$. Puis $3c = 7{,}30 - 1{,}60 = 5{,}70$, d'où $c = 1{,}90$.

Un cahier coûte $1{,}90$ € et un stylo $0{,}80$ €. Contrôle : $3{,}80 + 4{,}00 = 7{,}80$.

</details>

### Exercice 11 · ★★★★☆ — Droites dans un triangle

On donne $A(-2\,;1)$, $B(4\,;3)$ et $C(0\,;-3)$.

1. Déterminer une équation de la parallèle $\delta$ à $(BC)$ passant par $A$.
2. Soit $I$ le milieu de $[AB]$. Déterminer l'équation réduite de la médiane $(CI)$.
3. Calculer les coordonnées du point $E$, intersection de $\delta$ et $(CI)$.

<details><summary>Corrigé</summary>

1. $\overrightarrow{BC}\begin{pmatrix} -4 \\ -6 \end{pmatrix}$, colinéaire à $\vec{u}\begin{pmatrix} 2 \\ 3 \end{pmatrix}$. $\det(\overrightarrow{AM}, \vec{u}) = 3(x + 2) - 2(y - 1) = 0$, soit $\delta : 3x - 2y + 8 = 0$.
2. $I(1\,;2)$. Pente de $(CI)$ : $\dfrac{2 - (-3)}{1 - 0} = 5$ et l'ordonnée à l'origine est $-3$ : $(CI) : y = 5x - 3$.
3. On substitue : $3x - 2(5x - 3) + 8 = 0 \iff -7x + 14 = 0 \iff x = 2$, puis $y = 7$. Donc $E(2\,;7)$.

</details>

### Exercice 12 · ★★★★☆ — Famille de droites

Pour tout réel $m$, on note $d_m$ la droite d'équation $(m - 1)x + 2y - 4 = 0$.

1. Pour quelle valeur de $m$ la droite $d_m$ passe-t-elle par $P(2\,;1)$ ?
2. Pour quelle valeur de $m$ est-elle parallèle à $d : 3x - y + 1 = 0$ ?
3. Démontrer que toutes les droites $d_m$ passent par un même point.

<details><summary>Corrigé</summary>

1. $2(m - 1) + 2 - 4 = 0 \iff 2m - 4 = 0 \iff m = 2$.
2. Vecteurs directeurs : $\begin{pmatrix} -2 \\ m - 1 \end{pmatrix}$ pour $d_m$ et $\begin{pmatrix} 1 \\ 3 \end{pmatrix}$ pour $d$. $\det = -2 \times 3 - 1 \times (m - 1) = -5 - m$, nul pour $m = -5$. Contrôle : $d_{-5} : -6x + 2y - 4 = 0 \iff y = 3x + 2$, de pente $3$ comme $d$.
3. L'équation s'écrit $mx + (-x + 2y - 4) = 0$. Elle est vraie pour tout $m$ si $x = 0$ et $-x + 2y - 4 = 0$, soit $y = 2$. Toutes les droites $d_m$ passent par $(0\,;2)$.

</details>

### Exercice 13 · ★★★★★ — Ensemble de points équidistants

Soit $F(0\,;1)$. On cherche l'ensemble $\mathcal{P}$ des points $M(x\,;y)$ équidistants de $F$ et de l'axe des abscisses.

1. Exprimer $MF^2$ et la distance de $M$ à l'axe des abscisses (penser au projeté orthogonal).
2. Montrer que $M \in \mathcal{P} \iff y = \dfrac{x^2 + 1}{2}$. L'ensemble $\mathcal{P}$ est-il une droite ?
3. Déterminer les points d'intersection de $\mathcal{P}$ avec la droite $\Delta : y = x + \dfrac{1}{2}$.
4. Montrer que la droite $T : y = x$ n'a qu'un point commun avec $\mathcal{P}$.

<details><summary>Corrigé</summary>

1. $MF^2 = x^2 + (y - 1)^2$. Le projeté orthogonal de $M$ sur l'axe est $H(x\,;0)$, donc la distance vaut $MH = |y|$.
2. $MF = MH \iff MF^2 = MH^2 \iff x^2 + y^2 - 2y + 1 = y^2 \iff 2y = x^2 + 1$. Ce n'est pas une droite : c'est la courbe de $x \mapsto \dfrac{x^2 + 1}{2}$, une parabole (par exemple, $(0\,;0{,}5)$, $(1\,;1)$ et $(3\,;5)$ sont sur $\mathcal{P}$ mais pas alignés : $\det = 1 \times 4{,}5 - 3 \times 0{,}5 = 3 \neq 0$).
3. $\dfrac{x^2 + 1}{2} = x + \dfrac{1}{2} \iff x^2 + 1 = 2x + 1 \iff x(x - 2) = 0$. Points $\left(0\,;\dfrac{1}{2}\right)$ et $\left(2\,;\dfrac{5}{2}\right)$.
4. $\dfrac{x^2 + 1}{2} = x \iff x^2 - 2x + 1 = 0 \iff (x - 1)^2 = 0 \iff x = 1$. Un seul point commun : $(1\,;1)$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Pente de $y = -3x + 7$ <details><summary>Réponse</summary>$-3$</details>
2. Un vecteur directeur de $2x + 5y - 1 = 0$ <details><summary>Réponse</summary>$\begin{pmatrix} -5 \\ 2 \end{pmatrix}$</details>
3. Pente de la droite passant par $A(1\,;2)$ et $B(3\,;8)$ <details><summary>Réponse</summary>$\dfrac{6}{2} = 3$</details>
4. Équation réduite de $4x - 2y + 6 = 0$ <details><summary>Réponse</summary>$y = 2x + 3$</details>
5. Le point $(2\,;5)$ est-il sur $y = 3x - 1$ ? <details><summary>Réponse</summary>Oui : $6 - 1 = 5$</details>
6. Équation de la droite verticale passant par $(4\,;-1)$ <details><summary>Réponse</summary>$x = 4$</details>
7. Équation de la droite horizontale passant par $(4\,;-1)$ <details><summary>Réponse</summary>$y = -1$</details>
8. Position de $y = 2x + 1$ et $y = 2x - 5$ <details><summary>Réponse</summary>Strictement parallèles</details>
9. Pente d'une droite de vecteur directeur $\begin{pmatrix} 2 \\ -6 \end{pmatrix}$ <details><summary>Réponse</summary>$-3$</details>
10. Intersection de $y = x + 1$ avec l'axe des ordonnées <details><summary>Réponse</summary>$(0\,;1)$</details>
11. Intersection de $3x + 2y - 12 = 0$ avec l'axe des abscisses <details><summary>Réponse</summary>$(4\,;0)$</details>
12. Résoudre $x + y = 10$ et $x - y = 4$ <details><summary>Réponse</summary>$(7\,;3)$</details>
13. Équation réduite de la droite passant par $O$ de pente $\dfrac{1}{2}$ <details><summary>Réponse</summary>$y = \dfrac{1}{2}x$</details>
14. Pente de la droite d'équation $x = 3$ <details><summary>Réponse</summary>Aucune : la droite est verticale</details>
15. Les droites $x + 2y = 3$ et $2x + 4y = 1$ sont-elles sécantes ? <details><summary>Réponse</summary>Non : $1 \times 4 - 2 \times 2 = 0$, elles sont strictement parallèles</details>

# Fiches méthodes

## Déterminer une équation de droite

1. Identifier les données : deux points, un point et un vecteur directeur, ou un point et la pente.
2. Avec deux points $A$, $B$ : si $x_A = x_B$, la droite a pour équation $x = x_A$ ; sinon, calculer $m = \dfrac{y_B - y_A}{x_B - x_A}$.
3. Avec un point $A$ et un vecteur directeur $\vec{u}$ : écrire $\det(\overrightarrow{AM}, \vec{u}) = 0$ et développer.
4. Avec un point et la pente : écrire $y = mx + p$ et trouver $p$ en remplaçant par les coordonnées du point.
5. Contrôler en vérifiant que les points donnés satisfont l'équation.

**Exemple.** $A(0\,;1)$, $\vec{u}\begin{pmatrix} 2 \\ 1 \end{pmatrix}$ : $1 \times x - 2(y - 1) = 0$, soit $x - 2y + 2 = 0$.

## Passer d'une équation à une pente ou un vecteur directeur

1. Pour $ax + by + c = 0$ : un vecteur directeur est $\begin{pmatrix} -b \\ a \end{pmatrix}$.
2. Si $b \neq 0$, isoler $y$ pour obtenir l'équation réduite ; la pente est $-\dfrac{a}{b}$.
3. Pour $y = mx + p$ : un vecteur directeur est $\begin{pmatrix} 1 \\ m \end{pmatrix}$.
4. Graphiquement : la pente est le déplacement vertical quand on avance de $1$ horizontalement.

**Exemple.** $3x - 6y + 2 = 0$ : vecteur directeur $\begin{pmatrix} 6 \\ 3 \end{pmatrix}$, pente $\dfrac{1}{2}$.

## Étudier la position de deux droites

1. Calculer $ab' - a'b$ à partir des équations cartésiennes (ou comparer les pentes).
2. S'il est non nul, les droites sont sécantes : résoudre le système pour obtenir le point d'intersection.
3. S'il est nul, elles sont parallèles : tester si un point de l'une est sur l'autre pour savoir si elles sont confondues.

**Exemple.** $y = 2x + 1$ et $y = -x + 4$ : pentes différentes, $2x + 1 = -x + 4$ donne $x = 1$, intersection $(1\,;3)$.

## Résoudre un système de deux équations à deux inconnues

1. Si une inconnue est isolée (ou facile à isoler), utiliser la **substitution**.
2. Sinon, utiliser la **combinaison** : multiplier les lignes pour que les coefficients d'une inconnue soient opposés, puis additionner.
3. Calculer la seconde inconnue en remplaçant dans une équation.
4. Vérifier le couple trouvé dans **les deux** équations.

**Exemple.** $\begin{cases} x + 2y = 8 \\ 3x - 2y = 0 \end{cases}$ : en additionnant, $4x = 8$, $x = 2$, puis $y = 3$.
