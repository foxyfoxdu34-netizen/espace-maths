# Cours

## 1. Translation et vecteur

**Définition.** Soient $M$ et $M'$ deux points du plan. La **translation** qui transforme $M$ en $M'$ fait glisser tout point $P$ en un point $P'$ tel que $MM'P'P$ soit un parallélogramme (éventuellement aplati). On lui associe le **vecteur** $\overrightarrow{MM'}$.

Un vecteur $\overrightarrow{AB}$ (avec $A \neq B$) est caractérisé par :

- sa **direction** : celle de la droite $(AB)$ ;
- son **sens** : de $A$ vers $B$ ;
- sa **norme** : la longueur $AB$, notée $\|\overrightarrow{AB}\|$.

On note souvent un vecteur par une seule lettre : $\vec{u}$.

> **Exemple.** Sur un quadrillage, la translation qui transforme $A$ en $B$ en avançant de $3$ carreaux vers la droite et $2$ vers le haut transforme tout point $P$ en le point $P'$ obtenu par le même déplacement : $\overrightarrow{PP'} = \overrightarrow{AB}$.

## 2. Égalité de vecteurs et vecteur nul

**Définition.** Deux vecteurs sont **égaux** s'ils ont même direction, même sens et même norme (ils sont associés à la même translation).

**Propriété.** $\overrightarrow{AB} = \overrightarrow{DC}$ si et seulement si $ABCD$ est un parallélogramme (éventuellement aplati).

**Définition.** Le **vecteur nul**, noté $\vec{0}$, est associé à la translation qui ne déplace aucun point : $\overrightarrow{AA} = \vec{0}$. Sa norme est $0$.

Le vecteur **opposé** à $\overrightarrow{AB}$ est $\overrightarrow{BA}$ : $-\overrightarrow{AB} = \overrightarrow{BA}$.

**Propriété.** $I$ est le milieu de $[AB]$ si et seulement si $\overrightarrow{AI} = \overrightarrow{IB}$.

> **Exemple.** Si $ABCD$ est un parallélogramme de centre $O$, alors $\overrightarrow{AB} = \overrightarrow{DC}$, $\overrightarrow{AD} = \overrightarrow{BC}$ et $\overrightarrow{AO} = \overrightarrow{OC}$.

## 3. Somme de vecteurs et relation de Chasles

**Définition.** Enchaîner la translation de vecteur $\vec{u}$ puis celle de vecteur $\vec{v}$ revient à appliquer une seule translation, dont le vecteur est la **somme** $\vec{u} + \vec{v}$.

**Relation de Chasles.** Pour tous points $A$, $B$, $C$ :
$$\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}.$$

**Règle du parallélogramme.** Si $ABDC$ est un parallélogramme, alors $\overrightarrow{AB} + \overrightarrow{AC} = \overrightarrow{AD}$.

Pour **construire** $\vec{u} + \vec{v}$ : on trace $\vec{u}$, puis on place l'origine de $\vec{v}$ à l'extrémité de $\vec{u}$ ; la somme va de l'origine de $\vec{u}$ à l'extrémité de $\vec{v}$.

La **différence** est définie par $\vec{u} - \vec{v} = \vec{u} + (-\vec{v})$.

> **Exemple.** $\overrightarrow{AB} - \overrightarrow{CB} = \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$.

## 4. Produit d'un vecteur par un réel

**Définition.** Soit $\vec{u} \neq \vec{0}$ et $k$ un réel non nul. Le vecteur $k\vec{u}$ a :

- la **même direction** que $\vec{u}$ ;
- le **même sens** que $\vec{u}$ si $k > 0$, le **sens contraire** si $k < 0$ ;
- pour norme $|k| \times \|\vec{u}\|$.

Par convention, $0 \times \vec{u} = \vec{0}$ et $k \times \vec{0} = \vec{0}$.

**Règles de calcul.** $k(\vec{u} + \vec{v}) = k\vec{u} + k\vec{v}$ ; $(k + k')\vec{u} = k\vec{u} + k'\vec{u}$ ; $k(k'\vec{u}) = (kk')\vec{u}$.

**Définition.** Deux vecteurs $\vec{u}$ et $\vec{v}$ sont **colinéaires** si l'un est le produit de l'autre par un réel. Le vecteur nul est colinéaire à tout vecteur.

> **Exemple.** $I$ milieu de $[AB]$ équivaut à $\overrightarrow{AB} = 2\overrightarrow{AI}$. Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AI}$ sont colinéaires.

## 5. Coordonnées d'un vecteur

On munit le plan d'un repère orthonormé $(O\,;\vec{\imath}, \vec{\jmath})$ : $\vec{\imath}$ et $\vec{\jmath}$ ont pour norme $1$ et des directions perpendiculaires ; $(\vec{\imath}, \vec{\jmath})$ est une **base orthonormée**.

**Propriété.** Tout vecteur $\vec{u}$ s'écrit de façon unique $\vec{u} = x\vec{\imath} + y\vec{\jmath}$. Les réels $x$ et $y$ sont les **coordonnées** de $\vec{u}$ ; on note $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$.

**Propriétés.** Pour $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$, $\vec{v}\begin{pmatrix} x' \\ y' \end{pmatrix}$ et $k$ réel :

- $\vec{u} = \vec{v} \iff x = x'$ et $y = y'$ ;
- $\vec{u} + \vec{v}\begin{pmatrix} x + x' \\ y + y' \end{pmatrix}$ et $k\vec{u}\begin{pmatrix} kx \\ ky \end{pmatrix}$.

**Propriété.** Pour $A(x_A\,;y_A)$ et $B(x_B\,;y_B)$ :
$$\overrightarrow{AB}\begin{pmatrix} x_B - x_A \\ y_B - y_A \end{pmatrix} \qquad \text{et le milieu de } [AB] \text{ est } I\left(\frac{x_A + x_B}{2}\,;\frac{y_A + y_B}{2}\right).$$

> **Exemple.** $A(1\,;2)$, $B(4\,;-1)$ : $\overrightarrow{AB}\begin{pmatrix} 3 \\ -3 \end{pmatrix}$ et le milieu de $[AB]$ est $I(2{,}5\,;0{,}5)$.

## 6. Norme d'un vecteur et distance

**Propriété.** Dans une base orthonormée, si $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$, alors $\|\vec{u}\| = \sqrt{x^2 + y^2}$.

*Justification.* On représente $\vec{u}$ par $\overrightarrow{OM}$ avec $M(x\,;y)$ ; le triangle formé par $O$, $M$ et $H(x\,;0)$ est rectangle en $H$, de côtés $|x|$ et $|y|$ : le théorème de Pythagore donne $OM^2 = x^2 + y^2$.

**Conséquence (distance).** $AB = \|\overrightarrow{AB}\| = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.

> **Exemple.** $A(-1\,;3)$, $B(5\,;-5)$ : $AB = \sqrt{6^2 + (-8)^2} = \sqrt{100} = 10$.

## 7. Déterminant et colinéarité

**Définition.** Dans une base orthonormée, le **déterminant** de $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$ et $\vec{v}\begin{pmatrix} x' \\ y' \end{pmatrix}$ est le réel
$$\det(\vec{u}, \vec{v}) = \begin{vmatrix} x & x' \\ y & y' \end{vmatrix} = xy' - x'y.$$

**Théorème.** $\vec{u}$ et $\vec{v}$ sont colinéaires si et seulement si $\det(\vec{u}, \vec{v}) = 0$.

*Démonstration.* Si $\vec{u} = \vec{0}$, les vecteurs sont colinéaires et $\det(\vec{u}, \vec{v}) = 0 \times y' - x' \times 0 = 0$ : l'équivalence est vraie. On suppose désormais $\vec{u} \neq \vec{0}$.

- Si $\vec{u}$ et $\vec{v}$ sont colinéaires, il existe $k$ tel que $\vec{v} = k\vec{u}$, soit $x' = kx$ et $y' = ky$. Alors $xy' - x'y = x \cdot ky - kx \cdot y = 0$.
- Réciproquement, supposons $xy' - x'y = 0$.
  - Si $x \neq 0$, on pose $k = \dfrac{x'}{x}$ : on a $x' = kx$, et $xy' = x'y = kxy$, donc (en divisant par $x$) $y' = ky$. Ainsi $\vec{v} = k\vec{u}$.
  - Si $x = 0$, alors $y \neq 0$ (car $\vec{u} \neq \vec{0}$) et la condition devient $-x'y = 0$, donc $x' = 0$. En posant $k = \dfrac{y'}{y}$, on a $y' = ky$ et $x' = 0 = kx$. Ainsi $\vec{v} = k\vec{u}$.

Dans tous les cas, $\vec{u}$ et $\vec{v}$ sont colinéaires.

> **Exemple.** $\vec{u}\begin{pmatrix} 2 \\ -3 \end{pmatrix}$ et $\vec{v}\begin{pmatrix} -6 \\ 9 \end{pmatrix}$ : $\det(\vec{u}, \vec{v}) = 2 \times 9 - (-6) \times (-3) = 18 - 18 = 0$, ils sont colinéaires ($\vec{v} = -3\vec{u}$).

## 8. Alignement et parallélisme

**Propriétés.**

- Trois points $A$, $B$, $C$ sont **alignés** si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires.
- Les droites $(AB)$ et $(CD)$ sont **parallèles** si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires.

> **Exemple.** $A(-2\,;1)$, $B(1\,;3)$, $C(7\,;7)$ : $\overrightarrow{AB}\begin{pmatrix} 3 \\ 2 \end{pmatrix}$, $\overrightarrow{AC}\begin{pmatrix} 9 \\ 6 \end{pmatrix}$, $\det = 3 \times 6 - 9 \times 2 = 0$ : les points sont alignés.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Coordonnées de vecteurs

On donne $A(1\,;2)$, $B(4\,;-1)$ et $C(-2\,;3)$. Calculer les coordonnées de $\overrightarrow{AB}$, $\overrightarrow{AC}$ et $\overrightarrow{BC}$, puis vérifier que $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$.

<details><summary>Corrigé</summary>

$\overrightarrow{AB}\begin{pmatrix} 4 - 1 \\ -1 - 2 \end{pmatrix} = \begin{pmatrix} 3 \\ -3 \end{pmatrix}$, $\overrightarrow{AC}\begin{pmatrix} -2 - 1 \\ 3 - 2 \end{pmatrix} = \begin{pmatrix} -3 \\ 1 \end{pmatrix}$, $\overrightarrow{BC}\begin{pmatrix} -2 - 4 \\ 3 - (-1) \end{pmatrix} = \begin{pmatrix} -6 \\ 4 \end{pmatrix}$.

Vérification : $\overrightarrow{AB} + \overrightarrow{BC}$ a pour coordonnées $\begin{pmatrix} 3 - 6 \\ -3 + 4 \end{pmatrix} = \begin{pmatrix} -3 \\ 1 \end{pmatrix}$, ce sont celles de $\overrightarrow{AC}$ (relation de Chasles).

</details>

### Exercice 2 · ★☆☆☆☆ — Relation de Chasles

Simplifier :

- a) $\overrightarrow{MA} + \overrightarrow{AN}$
- b) $\overrightarrow{AB} - \overrightarrow{CB}$
- c) $\overrightarrow{BA} + \overrightarrow{CB} + \overrightarrow{AC}$
- d) $\overrightarrow{DA} + \overrightarrow{BC} + \overrightarrow{AB} + \overrightarrow{CD}$

<details><summary>Corrigé</summary>

a) $\overrightarrow{MA} + \overrightarrow{AN} = \overrightarrow{MN}$.

b) $\overrightarrow{AB} - \overrightarrow{CB} = \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$.

c) On réordonne : $\overrightarrow{CB} + \overrightarrow{BA} + \overrightarrow{AC} = \overrightarrow{CA} + \overrightarrow{AC} = \overrightarrow{CC} = \vec{0}$.

d) $\overrightarrow{DA} + \overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CD} = \overrightarrow{DD} = \vec{0}$.

</details>

### Exercice 3 · ★★☆☆☆ — Calculs en coordonnées

Soient $\vec{u}\begin{pmatrix} 2 \\ -1 \end{pmatrix}$ et $\vec{v}\begin{pmatrix} -3 \\ 4 \end{pmatrix}$.

1. Calculer les coordonnées de $\vec{u} + \vec{v}$, $3\vec{u}$, $2\vec{u} - \vec{v}$ et $-\vec{u} + \dfrac{1}{2}\vec{v}$.
2. Calculer $\|\vec{u}\|$, $\|\vec{v}\|$ et $\|\vec{u} + \vec{v}\|$. A-t-on $\|\vec{u} + \vec{v}\| = \|\vec{u}\| + \|\vec{v}\|$ ?

<details><summary>Corrigé</summary>

1. $\vec{u} + \vec{v}\begin{pmatrix} -1 \\ 3 \end{pmatrix}$ ; $3\vec{u}\begin{pmatrix} 6 \\ -3 \end{pmatrix}$ ; $2\vec{u} - \vec{v}\begin{pmatrix} 4 + 3 \\ -2 - 4 \end{pmatrix} = \begin{pmatrix} 7 \\ -6 \end{pmatrix}$ ; $-\vec{u} + \dfrac{1}{2}\vec{v}\begin{pmatrix} -2 - 1{,}5 \\ 1 + 2 \end{pmatrix} = \begin{pmatrix} -3{,}5 \\ 3 \end{pmatrix}$.
2. $\|\vec{u}\| = \sqrt{4 + 1} = \sqrt{5}$, $\|\vec{v}\| = \sqrt{9 + 16} = 5$, $\|\vec{u} + \vec{v}\| = \sqrt{1 + 9} = \sqrt{10} \approx 3{,}16$. Or $\sqrt{5} + 5 \approx 7{,}24$ : **non**, la norme d'une somme n'est pas la somme des normes.

</details>

### Exercice 4 · ★★☆☆☆ — Distance et milieu

On donne $A(-1\,;3)$, $B(5\,;-5)$ et $C(5\,;3)$.

1. Calculer $AB$ et les coordonnées du milieu $I$ de $[AB]$.
2. Calculer $IC$. Que peut-on en déduire pour le point $C$ ? Pour le triangle $ABC$ ?

<details><summary>Corrigé</summary>

1. $AB = \sqrt{6^2 + (-8)^2} = \sqrt{100} = 10$ et $I\left(\dfrac{-1 + 5}{2}\,;\dfrac{3 - 5}{2}\right) = (2\,;-1)$.
2. $IC = \sqrt{3^2 + 4^2} = 5 = \dfrac{AB}{2}$. Donc $C$ est sur le cercle de diamètre $[AB]$, et le triangle $ABC$ est rectangle en $C$. Vérification : $CA = 6$, $CB = 8$ et $6^2 + 8^2 = 100 = AB^2$.

</details>

### Exercice 5 · ★★☆☆☆ — Quatrième sommet d'un parallélogramme

On donne $A(1\,;1)$, $B(4\,;2)$ et $C(5\,;5)$. Déterminer les coordonnées du point $D$ tel que $ABCD$ soit un parallélogramme, puis celles de son centre.

<details><summary>Corrigé</summary>

$ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AD} = \overrightarrow{BC}$. Or $\overrightarrow{BC}\begin{pmatrix} 1 \\ 3 \end{pmatrix}$, donc $x_D - 1 = 1$ et $y_D - 1 = 3$ : $D(2\,;4)$.

Le centre est le milieu de $[AC]$ : $\left(\dfrac{1 + 5}{2}\,;\dfrac{1 + 5}{2}\right) = (3\,;3)$. Contrôle : le milieu de $[BD]$ est $\left(\dfrac{4 + 2}{2}\,;\dfrac{2 + 4}{2}\right) = (3\,;3)$.

</details>

### Exercice 6 · ★★★☆☆ — Colinéarité

1. Parmi $\vec{u}\begin{pmatrix} 2 \\ -3 \end{pmatrix}$, $\vec{v}\begin{pmatrix} -6 \\ 9 \end{pmatrix}$ et $\vec{w}\begin{pmatrix} 4 \\ 6 \end{pmatrix}$, lesquels sont colinéaires ?
2. Déterminer les réels $m$ pour lesquels $\vec{a}\begin{pmatrix} m \\ 2 \end{pmatrix}$ et $\vec{b}\begin{pmatrix} 3 \\ m + 1 \end{pmatrix}$ sont colinéaires.

<details><summary>Corrigé</summary>

1. $\det(\vec{u}, \vec{v}) = 2 \times 9 - (-6) \times (-3) = 0$ : colinéaires. $\det(\vec{u}, \vec{w}) = 2 \times 6 - 4 \times (-3) = 24 \neq 0$ : non colinéaires. Comme $\vec{v} = -3\vec{u}$, $\vec{v}$ et $\vec{w}$ ne sont pas colinéaires non plus ($\det(\vec{v}, \vec{w}) = -36 - 36 = -72$).
2. $\det(\vec{a}, \vec{b}) = m(m + 1) - 3 \times 2 = m^2 + m - 6 = (m - 2)(m + 3)$. Il est nul pour $m = 2$ ou $m = -3$.

</details>

### Exercice 7 · ★★★☆☆ — Alignement et parallélisme

On donne $A(-2\,;1)$, $B(1\,;3)$, $C(7\,;7)$, $D(4\,;6)$, $E(0\,;-1)$ et $F(6\,;3)$.

1. Les points $A$, $B$, $C$ sont-ils alignés ? Et $A$, $B$, $D$ ?
2. Les droites $(AB)$ et $(EF)$ sont-elles parallèles ?

<details><summary>Corrigé</summary>

1. $\overrightarrow{AB}\begin{pmatrix} 3 \\ 2 \end{pmatrix}$, $\overrightarrow{AC}\begin{pmatrix} 9 \\ 6 \end{pmatrix}$ : $\det = 3 \times 6 - 9 \times 2 = 0$, donc $A$, $B$, $C$ sont alignés. $\overrightarrow{AD}\begin{pmatrix} 6 \\ 5 \end{pmatrix}$ : $\det(\overrightarrow{AB}, \overrightarrow{AD}) = 3 \times 5 - 6 \times 2 = 3 \neq 0$, donc $A$, $B$, $D$ ne sont pas alignés.
2. $\overrightarrow{EF}\begin{pmatrix} 6 \\ 4 \end{pmatrix}$ : $\det(\overrightarrow{AB}, \overrightarrow{EF}) = 3 \times 4 - 6 \times 2 = 0$. Les vecteurs sont colinéaires, donc $(AB) \parallel (EF)$.

</details>

### Exercice 8 · ★★★☆☆ — Milieu et somme de vecteurs

Soit $ABC$ un triangle et $I$ le milieu de $[BC]$.

1. Démontrer que $\overrightarrow{AB} + \overrightarrow{AC} = 2\overrightarrow{AI}$.
2. Construire le point $D$ tel que $\overrightarrow{AD} = \overrightarrow{AB} + \overrightarrow{AC}$. Quelle est la nature de $ABDC$ ?

<details><summary>Corrigé</summary>

1. Par Chasles : $\overrightarrow{AB} = \overrightarrow{AI} + \overrightarrow{IB}$ et $\overrightarrow{AC} = \overrightarrow{AI} + \overrightarrow{IC}$. Comme $I$ est le milieu de $[BC]$, $\overrightarrow{IC} = \overrightarrow{BI} = -\overrightarrow{IB}$, d'où $\overrightarrow{AB} + \overrightarrow{AC} = 2\overrightarrow{AI} + \overrightarrow{IB} - \overrightarrow{IB} = 2\overrightarrow{AI}$.
2. $\overrightarrow{AD} = 2\overrightarrow{AI}$ : $D$ est le symétrique de $A$ par rapport à $I$. Les diagonales $[AD]$ et $[BC]$ ont le même milieu $I$, donc $ABDC$ est un parallélogramme (règle du parallélogramme).

</details>

### Exercice 9 · ★★★☆☆ — Forces en équilibre

Un objet est soumis à deux forces représentées par $\vec{F_1}\begin{pmatrix} 3 \\ 4 \end{pmatrix}$ et $\vec{F_2}\begin{pmatrix} -1 \\ 2 \end{pmatrix}$ (en newtons).

1. Calculer les coordonnées et la norme de la résultante $\vec{F} = \vec{F_1} + \vec{F_2}$.
2. Quelle force $\vec{F_3}$ faut-il ajouter pour que l'objet soit en équilibre ($\vec{F_1} + \vec{F_2} + \vec{F_3} = \vec{0}$) ?

<details><summary>Corrigé</summary>

1. $\vec{F}\begin{pmatrix} 2 \\ 6 \end{pmatrix}$ et $\|\vec{F}\| = \sqrt{4 + 36} = \sqrt{40} = 2\sqrt{10} \approx 6{,}32$ N.
2. $\vec{F_3} = -\vec{F}$, soit $\vec{F_3}\begin{pmatrix} -2 \\ -6 \end{pmatrix}$, de même norme $2\sqrt{10}$ N.

</details>

### Exercice 10 · ★★★★☆ — Trouver un point par colinéarité

On donne $A(1\,;2)$ et $B(3\,;5)$.

1. Déterminer le réel $x$ tel que $C(x\,;-1)$ soit aligné avec $A$ et $B$.
2. Avec cette valeur de $x$, déterminer le réel $y$ tel que la droite $(CE)$, avec $E(5\,;y)$, soit parallèle à $(AB)$. Que remarque-t-on ?

<details><summary>Corrigé</summary>

1. $\overrightarrow{AB}\begin{pmatrix} 2 \\ 3 \end{pmatrix}$, $\overrightarrow{AC}\begin{pmatrix} x - 1 \\ -3 \end{pmatrix}$. $\det = 2 \times (-3) - (x - 1) \times 3 = -6 - 3x + 3 = -3x - 3$. Il est nul pour $x = -1$ : $C(-1\,;-1)$.
2. $\overrightarrow{CE}\begin{pmatrix} 6 \\ y + 1 \end{pmatrix}$ et $\det(\overrightarrow{AB}, \overrightarrow{CE}) = 2(y + 1) - 6 \times 3 = 2y - 16$, nul pour $y = 8$ : $E(5\,;8)$. Comme $C$ est sur $(AB)$, la parallèle à $(AB)$ passant par $C$ est $(AB)$ elle-même : $E$ est aussi aligné avec $A$ et $B$.

</details>

### Exercice 11 · ★★★★☆ — Points définis par des relations vectorielles

Dans un repère orthonormé, on donne $A(0\,;0)$, $B(6\,;0)$ et $C(0\,;3)$. On définit $I$ milieu de $[AB]$, $J$ tel que $\overrightarrow{CJ} = \dfrac{2}{3}\overrightarrow{CB}$ et $K$ tel que $\overrightarrow{AK} = -\overrightarrow{AC}$.

1. Calculer les coordonnées de $I$, $J$ et $K$.
2. Démontrer que $I$, $J$, $K$ sont alignés.

<details><summary>Corrigé</summary>

1. $I(3\,;0)$. $\overrightarrow{CB}\begin{pmatrix} 6 \\ -3 \end{pmatrix}$ donc $\overrightarrow{CJ}\begin{pmatrix} 4 \\ -2 \end{pmatrix}$ et $J(0 + 4\,;3 - 2) = (4\,;1)$. $\overrightarrow{AC}\begin{pmatrix} 0 \\ 3 \end{pmatrix}$ donc $\overrightarrow{AK}\begin{pmatrix} 0 \\ -3 \end{pmatrix}$ et $K(0\,;-3)$.
2. $\overrightarrow{IJ}\begin{pmatrix} 1 \\ 1 \end{pmatrix}$, $\overrightarrow{IK}\begin{pmatrix} -3 \\ -3 \end{pmatrix}$ : $\det = 1 \times (-3) - (-3) \times 1 = 0$. Les vecteurs sont colinéaires ($\overrightarrow{IK} = -3\overrightarrow{IJ}$), donc $I$, $J$, $K$ sont alignés.

</details>

### Exercice 12 · ★★★★★ — Centre de gravité d'un triangle

Soit $ABC$ un triangle, $A'$ le milieu de $[BC]$ et $G$ le point défini par $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AA'}$.

1. Démontrer que $\overrightarrow{AG} = 2\overrightarrow{GA'}$.
2. Démontrer que $\overrightarrow{GB} + \overrightarrow{GC} = 2\overrightarrow{GA'}$ (on pourra s'inspirer de l'exercice 8).
3. En déduire que $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = \vec{0}$.
4. En repère, montrer que $x_G = \dfrac{x_A + x_B + x_C}{3}$ et $y_G = \dfrac{y_A + y_B + y_C}{3}$, puis calculer $G$ pour $A(-1\,;4)$, $B(2\,;-3)$, $C(5\,;5)$.

<details><summary>Corrigé</summary>

1. $\overrightarrow{GA'} = \overrightarrow{GA} + \overrightarrow{AA'} = -\dfrac{2}{3}\overrightarrow{AA'} + \overrightarrow{AA'} = \dfrac{1}{3}\overrightarrow{AA'}$, donc $\overrightarrow{AG} = \dfrac{2}{3}\overrightarrow{AA'} = 2 \times \dfrac{1}{3}\overrightarrow{AA'} = 2\overrightarrow{GA'}$.
2. $\overrightarrow{GB} + \overrightarrow{GC} = \overrightarrow{GA'} + \overrightarrow{A'B} + \overrightarrow{GA'} + \overrightarrow{A'C} = 2\overrightarrow{GA'}$, car $\overrightarrow{A'C} = -\overrightarrow{A'B}$ ($A'$ milieu de $[BC]$).
3. D'après 1, $\overrightarrow{GA} = -\overrightarrow{AG} = -2\overrightarrow{GA'}$. Donc $\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = -2\overrightarrow{GA'} + 2\overrightarrow{GA'} = \vec{0}$.
4. En abscisses : $(x_A - x_G) + (x_B - x_G) + (x_C - x_G) = 0$, soit $3x_G = x_A + x_B + x_C$ ; de même en ordonnées. Ici $x_G = \dfrac{-1 + 2 + 5}{3} = 2$ et $y_G = \dfrac{4 - 3 + 5}{3} = 2$ : $G(2\,;2)$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Simplifier $\overrightarrow{AB} + \overrightarrow{BC}$ <details><summary>Réponse</summary>$\overrightarrow{AC}$</details>
2. Simplifier $\overrightarrow{AB} + \overrightarrow{BA}$ <details><summary>Réponse</summary>$\vec{0}$</details>
3. Coordonnées de $\overrightarrow{AB}$ pour $A(2\,;5)$ et $B(-1\,;7)$ <details><summary>Réponse</summary>$\begin{pmatrix} -3 \\ 2 \end{pmatrix}$</details>
4. Norme de $\vec{u}\begin{pmatrix} 3 \\ -4 \end{pmatrix}$ <details><summary>Réponse</summary>$\sqrt{9 + 16} = 5$</details>
5. Milieu de $[AB]$ pour $A(1\,;-2)$ et $B(5\,;6)$ <details><summary>Réponse</summary>$(3\,;2)$</details>
6. Coordonnées de $2\vec{u} - \vec{v}$ pour $\vec{u}\begin{pmatrix} 1 \\ 3 \end{pmatrix}$ et $\vec{v}\begin{pmatrix} 4 \\ -1 \end{pmatrix}$ <details><summary>Réponse</summary>$\begin{pmatrix} -2 \\ 7 \end{pmatrix}$</details>
7. $\det(\vec{u}, \vec{v})$ pour $\vec{u}\begin{pmatrix} 1 \\ 2 \end{pmatrix}$ et $\vec{v}\begin{pmatrix} 3 \\ -1 \end{pmatrix}$ <details><summary>Réponse</summary>$1 \times (-1) - 3 \times 2 = -7$</details>
8. $\vec{u}\begin{pmatrix} 2 \\ 5 \end{pmatrix}$ et $\vec{v}\begin{pmatrix} 4 \\ 10 \end{pmatrix}$ sont-ils colinéaires ? <details><summary>Réponse</summary>Oui : $\det = 20 - 20 = 0$ ($\vec{v} = 2\vec{u}$)</details>
9. $ABCD$ est un parallélogramme : $\overrightarrow{AB}$ est égal à quel vecteur ? <details><summary>Réponse</summary>$\overrightarrow{DC}$</details>
10. Distance de $O$ à $M(-5\,;12)$ <details><summary>Réponse</summary>$\sqrt{25 + 144} = 13$</details>
11. Réel $k$ tel que $\begin{pmatrix} 6 \\ -9 \end{pmatrix} = k\begin{pmatrix} -2 \\ 3 \end{pmatrix}$ <details><summary>Réponse</summary>$k = -3$</details>
12. Coordonnées de $\vec{u} = 3\vec{\imath} - 2\vec{\jmath}$ <details><summary>Réponse</summary>$\begin{pmatrix} 3 \\ -2 \end{pmatrix}$</details>
13. Simplifier $\overrightarrow{MA} + \overrightarrow{AN} - \overrightarrow{MN}$ <details><summary>Réponse</summary>$\vec{0}$</details>
14. Valeur de $x$ pour que $\begin{pmatrix} x \\ 4 \end{pmatrix}$ et $\begin{pmatrix} 3 \\ 6 \end{pmatrix}$ soient colinéaires <details><summary>Réponse</summary>$6x - 12 = 0$, donc $x = 2$</details>

# Fiches méthodes

## Calculer avec des coordonnées

1. Écrire les coordonnées des points ou vecteurs donnés.
2. Pour $\overrightarrow{AB}$ : « arrivée moins départ », $\begin{pmatrix} x_B - x_A \\ y_B - y_A \end{pmatrix}$.
3. Pour une somme ou un produit par un réel, opérer coordonnée par coordonnée.
4. Pour une distance, appliquer $\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$ ; pour un milieu, faire la moyenne des coordonnées.

**Exemple.** $A(2\,;-1)$, $B(-2\,;2)$ : $\overrightarrow{AB}\begin{pmatrix} -4 \\ 3 \end{pmatrix}$, $AB = \sqrt{16 + 9} = 5$, milieu $(0\,;0{,}5)$.

## Simplifier avec la relation de Chasles

1. Transformer les différences en sommes : $-\overrightarrow{CB} = \overrightarrow{BC}$.
2. Réordonner les vecteurs pour que l'extrémité de l'un soit l'origine du suivant.
3. Appliquer $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ de proche en proche.
4. Inversement, pour faire apparaître un point $I$, « insérer » ce point : $\overrightarrow{AB} = \overrightarrow{AI} + \overrightarrow{IB}$.

**Exemple.** $\overrightarrow{AB} - \overrightarrow{AC} + \overrightarrow{BC} = \overrightarrow{CA} + \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{CC} = \vec{0}$.

## Démontrer un alignement ou un parallélisme

1. Pour l'alignement de $A$, $B$, $C$ : calculer $\overrightarrow{AB}$ et $\overrightarrow{AC}$. Pour le parallélisme de $(AB)$ et $(CD)$ : calculer $\overrightarrow{AB}$ et $\overrightarrow{CD}$.
2. Calculer le déterminant $xy' - x'y$ des deux vecteurs.
3. S'il est nul, les vecteurs sont colinéaires : points alignés ou droites parallèles. Sinon, conclure par la négative.

**Exemple.** $A(0\,;1)$, $B(2\,;5)$, $C(3\,;7)$ : $\overrightarrow{AB}\begin{pmatrix} 2 \\ 4 \end{pmatrix}$, $\overrightarrow{AC}\begin{pmatrix} 3 \\ 6 \end{pmatrix}$, $\det = 12 - 12 = 0$ : alignés.

## Démontrer qu'un quadrilatère est un parallélogramme

1. Calculer les coordonnées de deux vecteurs « opposés » du quadrilatère $ABCD$ : $\overrightarrow{AB}$ et $\overrightarrow{DC}$.
2. S'ils sont égaux, $ABCD$ est un parallélogramme.
3. Pour trouver un sommet manquant $D$, écrire $\overrightarrow{AD} = \overrightarrow{BC}$ et résoudre coordonnée par coordonnée.
4. Contrôler avec les milieux des diagonales, qui doivent être confondus.

**Exemple.** $A(0\,;0)$, $B(3\,;1)$, $C(4\,;4)$, $D(1\,;3)$ : $\overrightarrow{AB}\begin{pmatrix} 3 \\ 1 \end{pmatrix} = \overrightarrow{DC}\begin{pmatrix} 3 \\ 1 \end{pmatrix}$, donc $ABCD$ est un parallélogramme.
