# Cours

## 1. Vecteurs de l'espace

Les notions vues dans le plan s'étendent à l'espace. À tout couple de points $(A, B)$ on associe le vecteur $\overrightarrow{AB}$ ; la **translation** de vecteur $\vec{u}$ associe à tout point $M$ le point $M'$ tel que $\overrightarrow{MM'} = \vec{u}$.

Les règles de calcul sont les mêmes que dans le plan :
- **relation de Chasles** : $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$ ;
- **parallélogramme** : $ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AB} = \overrightarrow{DC}$ ;
- **milieu** : $I$ milieu de $[AB]$ si et seulement si $\overrightarrow{AI} = \dfrac{1}{2}\overrightarrow{AB}$.

Une **combinaison linéaire** de $\vec{u}$, $\vec{v}$, $\vec{w}$ est un vecteur de la forme $a\vec{u} + b\vec{v} + c\vec{w}$ avec $a, b, c$ réels.

**Convention pour le cube $ABCDEFGH$** : $ABCD$ est la face du bas, $EFGH$ celle du haut, $E$ au-dessus de $A$, $F$ de $B$, $G$ de $C$, $H$ de $D$.

> **Exemple.** Dans le cube, $\overrightarrow{AG} = \overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CG} = \overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AE}$.

## 2. Droites de l'espace

Deux vecteurs non nuls $\vec{u}$ et $\vec{v}$ sont **colinéaires** s'il existe un réel $k$ tel que $\vec{v} = k\vec{u}$.

La droite $d$ passant par $A$ et de **vecteur directeur** $\vec{u}$ (non nul) est l'ensemble des points $M$ tels que $\overrightarrow{AM} = t\vec{u}$, $t \in \mathbb{R}$.

- Trois points $A$, $B$, $C$ sont **alignés** si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires.
- Deux droites sont **parallèles** si et seulement si leurs vecteurs directeurs sont colinéaires.

## 3. Plans de l'espace

Soit $A$ un point et $\vec{u}$, $\vec{v}$ deux vecteurs **non colinéaires**. Le plan passant par $A$ et dirigé par $(\vec{u}, \vec{v})$ est l'ensemble des points $M$ tels que $\overrightarrow{AM} = s\vec{u} + t\vec{v}$, $s, t \in \mathbb{R}$. Le couple $(\vec{u}, \vec{v})$ définit la **direction** du plan.

Trois vecteurs sont **coplanaires** si l'un est combinaison linéaire des deux autres. Quatre points $A$, $B$, $C$, $D$ sont coplanaires si et seulement si $\overrightarrow{AB}$, $\overrightarrow{AC}$, $\overrightarrow{AD}$ sont coplanaires.

## 4. Bases et repères

Trois vecteurs **non coplanaires** $(\vec{\imath}, \vec{\jmath}, \vec{k})$ forment une **base** de l'espace : tout vecteur $\vec{w}$ s'écrit de façon **unique** $\vec{w} = x\vec{\imath} + y\vec{\jmath} + z\vec{k}$. Les réels $(x\,;y\,;z)$ sont les **coordonnées** de $\vec{w}$.

Avec une origine $O$, $(O\,;\vec{\imath}, \vec{\jmath}, \vec{k})$ est un **repère** ; les coordonnées de $M$ sont celles de $\overrightarrow{OM}$.

**Formules** : $\overrightarrow{AB}\,(x_B - x_A\,;\,y_B - y_A\,;\,z_B - z_A)$ ; milieu de $[AB]$ : $\left(\dfrac{x_A + x_B}{2}\,;\dfrac{y_A + y_B}{2}\,;\dfrac{z_A + z_B}{2}\right)$.

> **Exemple.** $\vec{u}\,(2\,;-4\,;6)$ et $\vec{v}\,(-1\,;2\,;-3)$ : $\vec{u} = -2\vec{v}$, ils sont colinéaires.
> $\vec{u}\,(1\,;0\,;1)$, $\vec{v}\,(0\,;1\,;1)$, $\vec{w}\,(2\,;3\,;5)$ : $\vec{w} = 2\vec{u} + 3\vec{v}$, ils sont coplanaires.

## 5. Positions relatives

**Deux droites** : coplanaires (sécantes, ou parallèles) ou **non coplanaires** (ni parallèles ni sécantes).

**Une droite et un plan** : la droite est contenue dans le plan, parallèle au plan (sans point commun), ou **sécante** au plan en un point. Une droite est parallèle à un plan si elle est parallèle à une droite de ce plan.

**Deux plans** : parallèles (confondus ou disjoints) ou **sécants** suivant une droite. Deux plans sont parallèles si deux droites sécantes de l'un sont parallèles à l'autre.

**Théorème du toit.** Si $d_1 \subset \mathcal{P}_1$ et $d_2 \subset \mathcal{P}_2$ sont parallèles, et si $\mathcal{P}_1$ et $\mathcal{P}_2$ sont sécants suivant $\Delta$, alors $\Delta$ est parallèle à $d_1$ et $d_2$.

# Exercices

### Exercice 1 · ★☆☆☆☆

$ABCDEFGH$ est un cube. Exprimer $\overrightarrow{AG}$, $\overrightarrow{BH}$ et $\overrightarrow{EC}$ en fonction de $\overrightarrow{AB}$, $\overrightarrow{AD}$ et $\overrightarrow{AE}$.

<details><summary>Corrigé</summary>

- $\overrightarrow{AG} = \overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CG} = \overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AE}$.
- $\overrightarrow{BH} = \overrightarrow{BA} + \overrightarrow{AD} + \overrightarrow{DH} = -\overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AE}$.
- $\overrightarrow{EC} = \overrightarrow{EA} + \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AB} + \overrightarrow{AD} - \overrightarrow{AE}$.

</details>

### Exercice 2 · ★★☆☆☆

On donne $A(1\,;0\,;2)$, $B(3\,;1\,;0)$, $C(5\,;2\,;-2)$ et $D(0\,;1\,;1)$.

1. Les points $A$, $B$, $C$ sont-ils alignés ?
2. Les points $A$, $B$, $D$ sont-ils alignés ?

<details><summary>Corrigé</summary>

1. $\overrightarrow{AB}\,(2\,;1\,;-2)$ et $\overrightarrow{AC}\,(4\,;2\,;-4) = 2\overrightarrow{AB}$ : oui, alignés.
2. $\overrightarrow{AD}\,(-1\,;1\,;-1)$. S'il existait $k$ avec $\overrightarrow{AD} = k\overrightarrow{AB}$, on aurait $k = -\frac{1}{2}$ (abscisses) et $k = 1$ (ordonnées) : impossible. Non alignés.

</details>

### Exercice 3 · ★★☆☆☆

Montrer que les vecteurs $\vec{u}\,(1\,;2\,;-1)$, $\vec{v}\,(0\,;1\,;3)$ et $\vec{w}\,(2\,;5\,;1)$ sont coplanaires.

<details><summary>Corrigé</summary>

On cherche $a$, $b$ tels que $\vec{w} = a\vec{u} + b\vec{v}$ : $\begin{cases} a = 2 \\ 2a + b = 5 \\ -a + 3b = 1 \end{cases}$. On trouve $a = 2$, $b = 1$, et la troisième équation est vérifiée : $-2 + 3 = 1$.

Donc $\vec{w} = 2\vec{u} + \vec{v}$ : les trois vecteurs sont coplanaires.

</details>

### Exercice 4 · ★★★☆☆

$ABCDEFGH$ est un cube ; $I$ est le milieu de $[EF]$ et $J$ celui de $[FG]$.

1. Exprimer $\overrightarrow{IJ}$ en fonction de $\overrightarrow{EG}$.
2. En déduire que la droite $(IJ)$ est parallèle au plan $(ACG)$.

<details><summary>Corrigé</summary>

1. $\overrightarrow{IJ} = \overrightarrow{IF} + \overrightarrow{FJ} = \dfrac{1}{2}\overrightarrow{EF} + \dfrac{1}{2}\overrightarrow{FG} = \dfrac{1}{2}\overrightarrow{EG}$.
2. $AEGC$ est un rectangle, donc $\overrightarrow{EG} = \overrightarrow{AC}$ et $\overrightarrow{IJ} = \dfrac{1}{2}\overrightarrow{AC}$. La droite $(IJ)$ est parallèle à la droite $(AC)$, contenue dans le plan $(ACG)$ : elle est parallèle à ce plan.

</details>

### Exercice 5 · ★★★★☆

$ABCDEFGH$ est un cube ; on se place dans le repère $(A\,;\overrightarrow{AB}, \overrightarrow{AD}, \overrightarrow{AE})$. $I$ est le milieu de $[FG]$ et $K$ le centre de la face $ABCD$.

1. Donner les coordonnées de $G$, $I$ et $K$.
2. Montrer que $(\overrightarrow{AI}, \overrightarrow{AK}, \overrightarrow{AG})$ est une base de l'espace.
3. Décomposer $\overrightarrow{AE}$ dans cette base. Interpréter géométriquement.

<details><summary>Corrigé</summary>

1. $G(1\,;1\,;1)$ ; $F(1\,;0\,;1)$ donc $I\left(1\,;\frac{1}{2}\,;1\right)$ ; $K\left(\frac{1}{2}\,;\frac{1}{2}\,;0\right)$.
2. Cherchons $a$, $b$ avec $\overrightarrow{AG} = a\overrightarrow{AI} + b\overrightarrow{AK}$ : $\begin{cases} a + \frac{1}{2}b = 1 \\ \frac{1}{2}a + \frac{1}{2}b = 1 \\ a = 1 \end{cases}$. La 3ᵉ donne $a = 1$, la 1ʳᵉ $b = 0$, et la 2ᵉ donne alors $\frac{1}{2} = 1$ : impossible. Les vecteurs ne sont pas coplanaires (et $\overrightarrow{AI}$, $\overrightarrow{AK}$ ne sont pas colinéaires) : c'est une base.
3. $a\overrightarrow{AI} + b\overrightarrow{AK} + c\overrightarrow{AG} = (0\,;0\,;1)$ donne $\begin{cases} a + \frac{1}{2}b + c = 0 \\ \frac{1}{2}a + \frac{1}{2}b + c = 0 \\ a + c = 1 \end{cases}$. En soustrayant les deux premières : $a = 0$, puis $c = 1$ et $b = -2$.

   $\overrightarrow{AE} = -2\overrightarrow{AK} + \overrightarrow{AG}$. En effet $2\overrightarrow{AK} = \overrightarrow{AC}$ et $\overrightarrow{AG} - \overrightarrow{AC} = \overrightarrow{CG} = \overrightarrow{AE}$.

</details>

### Exercice 6 · ★★★★★

$ABCD$ est un tétraèdre. $I$, $J$, $K$, $L$, $M$, $N$ sont les milieux respectifs de $[AB]$, $[CD]$, $[AC]$, $[BD]$, $[AD]$, $[BC]$.

1. Soit $G$ le milieu de $[IJ]$. Montrer que $\overrightarrow{AG} = \dfrac{1}{4}\left(\overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD}\right)$.
2. En déduire que les segments $[IJ]$, $[KL]$ et $[MN]$, qui joignent les milieux des arêtes opposées, ont le même milieu.

<details><summary>Corrigé</summary>

1. $\overrightarrow{AG} = \dfrac{1}{2}\left(\overrightarrow{AI} + \overrightarrow{AJ}\right)$ avec $\overrightarrow{AI} = \dfrac{1}{2}\overrightarrow{AB}$ et $\overrightarrow{AJ} = \dfrac{1}{2}\left(\overrightarrow{AC} + \overrightarrow{AD}\right)$. Donc $\overrightarrow{AG} = \dfrac{1}{4}\left(\overrightarrow{AB} + \overrightarrow{AC} + \overrightarrow{AD}\right)$.
2. Le même calcul pour le milieu $G'$ de $[KL]$ : $\overrightarrow{AG'} = \dfrac{1}{2}\left(\dfrac{1}{2}\overrightarrow{AC} + \dfrac{1}{2}(\overrightarrow{AB} + \overrightarrow{AD})\right)$, qui donne la même expression ; de même pour le milieu $G''$ de $[MN]$. Donc $\overrightarrow{AG} = \overrightarrow{AG'} = \overrightarrow{AG''}$ et $G = G' = G''$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CD}$ <details><summary>Réponse</summary>$\overrightarrow{AD}$</details>
2. $\overrightarrow{AB} - \overrightarrow{AC}$ <details><summary>Réponse</summary>$\overrightarrow{CB}$</details>
3. $A(1\,;2\,;3)$, $B(3\,;1\,;5)$ : coordonnées de $\overrightarrow{AB}$ <details><summary>Réponse</summary>$(2\,;-1\,;2)$</details>
4. Milieu de $[AB]$ avec $A(1\,;2\,;3)$, $B(3\,;0\,;-1)$ <details><summary>Réponse</summary>$(2\,;1\,;1)$</details>
5. $\vec{u}\,(1\,;-2\,;3)$ : coordonnées de $-3\vec{u}$ <details><summary>Réponse</summary>$(-3\,;6\,;-9)$</details>
6. $(2\,;4\,;-6)$ et $(-1\,;-2\,;3)$ colinéaires ? <details><summary>Réponse</summary>Oui, coefficient $-2$</details>
7. $(1\,;2\,;3)$ et $(2\,;4\,;5)$ colinéaires ? <details><summary>Réponse</summary>Non</details>
8. Cube : $\overrightarrow{AB} + \overrightarrow{AD}$ <details><summary>Réponse</summary>$\overrightarrow{AC}$</details>
9. Cube : $\overrightarrow{AE} + \overrightarrow{EH}$ <details><summary>Réponse</summary>$\overrightarrow{AH}$</details>
10. Cube : vecteur égal à $\overrightarrow{AE}$ partant de $C$ <details><summary>Réponse</summary>$\overrightarrow{CG}$</details>
11. Deux droites non parallèles sont-elles toujours sécantes dans l'espace ? <details><summary>Réponse</summary>Non, elles peuvent être non coplanaires</details>
12. Combien de vecteurs dans une base de l'espace ? <details><summary>Réponse</summary>$3$, non coplanaires</details>

# Fiches méthodes

## Exprimer un vecteur sur une figure

1. Trouver un **chemin** de points de la figure allant de l'origine à l'extrémité du vecteur (relation de Chasles).
2. Remplacer chaque morceau par un vecteur égal parmi les vecteurs de référence (arêtes parallèles du cube, milieux : $\frac{1}{2}$).

## Montrer que trois points sont alignés / deux droites parallèles

Calculer deux vecteurs, puis chercher $k$ tel que $\vec{v} = k\vec{u}$ : les **trois** coordonnées doivent donner le **même** $k$.

## Montrer que trois vecteurs sont coplanaires (ou forment une base)

1. Chercher $a$ et $b$ tels que $\vec{w} = a\vec{u} + b\vec{v}$ : système de **trois** équations à **deux** inconnues.
2. Résoudre avec deux équations, puis **vérifier** la troisième.
   - Vérifiée : coplanaires.
   - Non vérifiée (et $\vec{u}$, $\vec{v}$ non colinéaires) : non coplanaires, donc base de l'espace.

## Montrer qu'une droite est parallèle à un plan

Trouver une droite du plan qui lui est parallèle, ou montrer que son vecteur directeur est combinaison linéaire de deux vecteurs directeurs du plan.
