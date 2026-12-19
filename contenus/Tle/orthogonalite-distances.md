# Cours

## 1. Produit scalaire dans l'espace

Deux vecteurs $\vec{u}$ et $\vec{v}$ de l'espace sont toujours contenus dans un même plan : on définit leur produit scalaire comme dans le plan.

- **Avec les normes et l'angle** : $\vec{u} \cdot \vec{v} = \|\vec{u}\| \times \|\vec{v}\| \times \cos(\vec{u}, \vec{v})$ (et $0$ si l'un est nul).
- **Avec un projeté** : si $H$ est le projeté orthogonal de $C$ sur $(AB)$, $\overrightarrow{AB} \cdot \overrightarrow{AC} = \overrightarrow{AB} \cdot \overrightarrow{AH}$.
- **Formules de polarisation** : $\|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + 2\,\vec{u} \cdot \vec{v} + \|\vec{v}\|^2$, donc $\vec{u} \cdot \vec{v} = \dfrac{1}{2}\left(\|\vec{u} + \vec{v}\|^2 - \|\vec{u}\|^2 - \|\vec{v}\|^2\right)$.

**Propriétés.** Le produit scalaire est **symétrique** ($\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u}$) et **bilinéaire** : $\vec{u} \cdot (\vec{v} + \vec{w}) = \vec{u} \cdot \vec{v} + \vec{u} \cdot \vec{w}$ et $(k\vec{u}) \cdot \vec{v} = k(\vec{u} \cdot \vec{v})$. De plus $\vec{u} \cdot \vec{u} = \|\vec{u}\|^2$.

## 2. Orthogonalité

$\vec{u}$ et $\vec{v}$ sont **orthogonaux** si et seulement si $\vec{u} \cdot \vec{v} = 0$.

- Deux droites sont **orthogonales** si leurs vecteurs directeurs sont orthogonaux (elles ne sont pas forcément sécantes).
- Une droite est **orthogonale à un plan** si elle est orthogonale à **deux droites sécantes** de ce plan ; elle est alors orthogonale à **toutes** les droites du plan.
- Un **vecteur normal** à un plan $\mathcal{P}$ est un vecteur non nul orthogonal à deux vecteurs non colinéaires de $\mathcal{P}$. Le plan passant par $A$ et de vecteur normal $\vec{n}$ est l'ensemble des points $M$ tels que $\overrightarrow{AM} \cdot \vec{n} = 0$.

## 3. Calculs en base orthonormée

Une base $(\vec{\imath}, \vec{\jmath}, \vec{k})$ est **orthonormée** si ses vecteurs sont deux à deux orthogonaux et de norme $1$. Dans une telle base, si $\vec{u}\,(x\,;y\,;z)$ et $\vec{v}\,(x'\,;y'\,;z')$ :

$$\vec{u} \cdot \vec{v} = xx' + yy' + zz' \qquad \|\vec{u}\| = \sqrt{x^2 + y^2 + z^2}$$

$$AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}$$

> **Exemple.** $\vec{u}\,(1\,;2\,;-2)$ et $\vec{v}\,(3\,;0\,;1)$ : $\vec{u} \cdot \vec{v} = 3 + 0 - 2 = 1$, $\|\vec{u}\| = 3$, $\|\vec{v}\| = \sqrt{10}$.
> $\cos(\vec{u}, \vec{v}) = \dfrac{1}{3\sqrt{10}}$, d'où un angle d'environ $83{,}9°$.

## 4. Projeté orthogonal et distances

Le **projeté orthogonal** de $M$ sur un plan $\mathcal{P}$ est le point $H$ de $\mathcal{P}$ tel que $(MH)$ soit orthogonale à $\mathcal{P}$ (ou $H = M$ si $M \in \mathcal{P}$). On définit de même le projeté sur une droite $d$ : $H \in d$ et $\overrightarrow{MH}$ orthogonal à un vecteur directeur de $d$.

**Théorème.** Le projeté orthogonal $H$ de $M$ sur $\mathcal{P}$ est le point de $\mathcal{P}$ **le plus proche** de $M$. La distance $MH$ est la **distance de $M$ au plan**.

*Démonstration.* Pour tout point $N$ de $\mathcal{P}$, $\overrightarrow{MH}$ est orthogonal à $\overrightarrow{HN}$ (vecteur du plan). D'après le théorème de Pythagore dans le triangle $MHN$ rectangle en $H$ : $MN^2 = MH^2 + HN^2 \geq MH^2$, avec égalité seulement si $N = H$.

> **Exemple.** Dans un cube de côté $1$, repère $(A\,;\overrightarrow{AB}, \overrightarrow{AD}, \overrightarrow{AE})$ : $\overrightarrow{AG}\,(1\,;1\,;1)$, $\overrightarrow{BD}\,(-1\,;1\,;0)$, $\overrightarrow{BE}\,(-1\,;0\,;1)$. On a $\overrightarrow{AG} \cdot \overrightarrow{BD} = 0$ et $\overrightarrow{AG} \cdot \overrightarrow{BE} = 0$ : la droite $(AG)$ est orthogonale au plan $(BDE)$.

## 5. Plan médiateur

L'ensemble des points $M$ équidistants de $A$ et $B$ est le **plan médiateur** de $[AB]$ : le plan passant par le milieu $I$ de $[AB]$ et de vecteur normal $\overrightarrow{AB}$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Dans un repère orthonormé, on donne $\vec{u}\,(2\,;-1\,;3)$ et $\vec{v}\,(1\,;5\,;1)$.

1. Calculer $\vec{u} \cdot \vec{v}$. Conclure.
2. Calculer $\|\vec{u}\|$.

<details><summary>Corrigé</summary>

1. $\vec{u} \cdot \vec{v} = 2 - 5 + 3 = 0$ : les vecteurs sont orthogonaux.
2. $\|\vec{u}\| = \sqrt{4 + 1 + 9} = \sqrt{14}$.

</details>

### Exercice 2 · ★★☆☆☆

Déterminer l'angle entre les vecteurs $\vec{u}\,(1\,;1\,;0)$ et $\vec{v}\,(0\,;1\,;1)$.

<details><summary>Corrigé</summary>

$\vec{u} \cdot \vec{v} = 1$ et $\|\vec{u}\| = \|\vec{v}\| = \sqrt{2}$, donc $\cos(\vec{u}, \vec{v}) = \dfrac{1}{2}$ : l'angle mesure $60°$.

</details>

### Exercice 3 · ★★☆☆☆

On donne $A(1\,;0\,;0)$, $B(0\,;2\,;0)$ et $C(0\,;0\,;3)$ dans un repère orthonormé. Calculer une mesure de l'angle $\widehat{BAC}$ au dixième de degré.

<details><summary>Corrigé</summary>

$\overrightarrow{AB}\,(-1\,;2\,;0)$, $\overrightarrow{AC}\,(-1\,;0\,;3)$ : $\overrightarrow{AB} \cdot \overrightarrow{AC} = 1$, $AB = \sqrt{5}$, $AC = \sqrt{10}$.

$\cos \widehat{BAC} = \dfrac{1}{\sqrt{50}}$, donc $\widehat{BAC} \approx 81{,}9°$.

</details>

### Exercice 4 · ★★★☆☆

$ABCDEFGH$ est un cube d'arête $a$. Sans repère, calculer $\overrightarrow{AB} \cdot \overrightarrow{AG}$, puis $\overrightarrow{AC} \cdot \overrightarrow{AG}$, en utilisant des projetés orthogonaux.

<details><summary>Corrigé</summary>

- Le projeté de $G$ sur $(AB)$ est $B$ (car $(BG)$ est dans le plan $(BCG)$, orthogonal à $(AB)$). Donc $\overrightarrow{AB} \cdot \overrightarrow{AG} = \overrightarrow{AB} \cdot \overrightarrow{AB} = a^2$.
- Le projeté de $G$ sur $(AC)$ est $C$ (car $(CG)$ est orthogonale au plan $(ABC)$). Donc $\overrightarrow{AC} \cdot \overrightarrow{AG} = AC^2 = 2a^2$.

</details>

### Exercice 5 · ★★★★☆

Cube de côté $1$, repère $(A\,;\overrightarrow{AB}, \overrightarrow{AD}, \overrightarrow{AE})$. On a vu que $(AG)$ est orthogonale au plan $(BDE)$.

1. Le projeté orthogonal $H$ de $A$ sur $(BDE)$ est sur $(AG)$ : on pose $H(t\,;t\,;t)$. Déterminer $t$ en écrivant $\overrightarrow{BH} \cdot \overrightarrow{AG} = 0$.
2. En déduire la distance de $A$ au plan $(BDE)$.

<details><summary>Corrigé</summary>

1. $\overrightarrow{BH}\,(t - 1\,;t\,;t)$ et $\overrightarrow{AG}\,(1\,;1\,;1)$ : $3t - 1 = 0$, donc $t = \dfrac{1}{3}$.

   (Comme $\overrightarrow{BH}$ est orthogonal à $\vec{n} = \overrightarrow{AG}$, $H$ est bien dans le plan passant par $B$ de vecteur normal $\overrightarrow{AG}$.)

2. $AH = \sqrt{3 \times \dfrac{1}{9}} = \dfrac{\sqrt{3}}{3} \approx 0{,}577$.

</details>

### Exercice 6 · ★★★★★

On donne $A(1\,;0\,;2)$ et $B(3\,;2\,;0)$ dans un repère orthonormé, et $I$ le milieu de $[AB]$.

1. Démontrer que $MA^2 - MB^2 = 2\,\overrightarrow{IM} \cdot \overrightarrow{AB}$ pour tout point $M$.
2. En déduire que $MA = MB$ si et seulement si $\overrightarrow{IM} \cdot \overrightarrow{AB} = 0$.
3. Le point $M(3\,;0\,;1)$ appartient-il au plan médiateur de $[AB]$ ? Vérifier par un calcul de distances.

<details><summary>Corrigé</summary>

1. $MA^2 - MB^2 = (\overrightarrow{MA} - \overrightarrow{MB}) \cdot (\overrightarrow{MA} + \overrightarrow{MB})$. Or $\overrightarrow{MA} - \overrightarrow{MB} = \overrightarrow{MA} + \overrightarrow{BM} = \overrightarrow{BA}$ et $\overrightarrow{MA} + \overrightarrow{MB} = 2\overrightarrow{MI}$. Donc $MA^2 - MB^2 = 2\,\overrightarrow{BA} \cdot \overrightarrow{MI} = 2\,\overrightarrow{AB} \cdot \overrightarrow{IM}$ (deux changements de signe).
2. $MA = MB \iff MA^2 - MB^2 = 0 \iff \overrightarrow{IM} \cdot \overrightarrow{AB} = 0$ : c'est le plan passant par $I$ de vecteur normal $\overrightarrow{AB}$.
3. $I(2\,;1\,;1)$, $\overrightarrow{IM}\,(1\,;-1\,;0)$, $\overrightarrow{AB}\,(2\,;2\,;-2)$ : $\overrightarrow{IM} \cdot \overrightarrow{AB} = 2 - 2 + 0 = 0$. Oui.

   Vérification : $MA^2 = 4 + 0 + 1 = 5$ et $MB^2 = 0 + 4 + 1 = 5$.

</details>

# Automatismes

Répondre de tête, puis vérifier (repère orthonormé).

1. $(1\,;2\,;3) \cdot (3\,;0\,;-1)$ <details><summary>Réponse</summary>$0$</details>
2. Norme de $(2\,;-1\,;2)$ <details><summary>Réponse</summary>$3$</details>
3. Norme de $(1\,;1\,;1)$ <details><summary>Réponse</summary>$\sqrt{3}$</details>
4. Distance entre $A(1\,;0\,;0)$ et $B(0\,;1\,;0)$ <details><summary>Réponse</summary>$\sqrt{2}$</details>
5. $\|\vec{u}\| = 2$, $\|\vec{v}\| = 3$, angle $60°$ : $\vec{u} \cdot \vec{v}$ <details><summary>Réponse</summary>$3$</details>
6. $\vec{u} \cdot \vec{u}$ en fonction de la norme <details><summary>Réponse</summary>$\|\vec{u}\|^2$</details>
7. $\|\vec{u} - \vec{v}\|^2$ développé <details><summary>Réponse</summary>$\|\vec{u}\|^2 - 2\vec{u} \cdot \vec{v} + \|\vec{v}\|^2$</details>
8. Valeur de $a$ pour que $(a\,;1\,;2) \perp (1\,;1\,;1)$ <details><summary>Réponse</summary>$a = -3$</details>
9. Diagonale d'un cube de côté $a$ <details><summary>Réponse</summary>$a\sqrt{3}$</details>
10. Condition pour qu'une droite soit orthogonale à un plan <details><summary>Réponse</summary>Orthogonale à deux droites sécantes du plan</details>
11. $(1\,;0\,;0)$ et $(0\,;5\,;-2)$ orthogonaux ? <details><summary>Réponse</summary>Oui</details>
12. Distance de $M(1\,;2\,;5)$ au plan $(xOy)$ <details><summary>Réponse</summary>$5$ (projeté $(1\,;2\,;0)$)</details>

# Fiches méthodes

## Calculer un produit scalaire

- **Repère orthonormé** connu : formule $xx' + yy' + zz'$.
- **Figure simple sans repère** (cube, pavé) : projeter un vecteur sur l'autre, ou utiliser la décomposition par Chasles et la bilinéarité.
- **Longueurs connues** : polarisation $\vec{u} \cdot \vec{v} = \frac{1}{2}\left(\|\vec{u} + \vec{v}\|^2 - \|\vec{u}\|^2 - \|\vec{v}\|^2\right)$.

## Calculer un angle

$\cos \widehat{BAC} = \dfrac{\overrightarrow{AB} \cdot \overrightarrow{AC}}{AB \times AC}$, puis $\arccos$ à la calculatrice (mode degrés).

## Montrer qu'une droite est orthogonale à un plan

Trouver deux vecteurs **non colinéaires** du plan et vérifier que le vecteur directeur de la droite a un produit scalaire **nul** avec chacun.

## Calculer la distance d'un point à un plan

1. Trouver un vecteur normal $\vec{n}$ au plan.
2. Le projeté $H$ de $M$ vérifie $\overrightarrow{MH} = t\vec{n}$ et $H \in \mathcal{P}$ : on en déduit $t$.
3. La distance vaut $MH = |t| \times \|\vec{n}\|$.
