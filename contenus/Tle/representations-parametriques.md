# Cours

Dans tout ce chapitre, l'espace est muni d'un **repère orthonormé** $(O\,;\vec{\imath}, \vec{\jmath}, \vec{k})$.

## 1. Représentation paramétrique d'une droite

La droite $d$ passant par $A(x_A\,;y_A\,;z_A)$ et de vecteur directeur $\vec{u}\,(a\,;b\,;c)$ est l'ensemble des points $M(x\,;y\,;z)$ tels que $\overrightarrow{AM} = t\vec{u}$, $t \in \mathbb{R}$, c'est-à-dire :

$$\begin{cases} x = x_A + ta \\ y = y_A + tb \\ z = z_A + tc \end{cases} \qquad t \in \mathbb{R}$$

C'est **une** représentation paramétrique de $d$ : on en obtient d'autres en changeant de point ou de vecteur directeur.

> **Exemple.** La droite passant par $A(1\,;2\,;-1)$ de vecteur directeur $\vec{u}\,(2\,;0\,;3)$ : $x = 1 + 2t$, $y = 2$, $z = -1 + 3t$.
> Le point $B(5\,;2\,;5)$ est sur $d$ : $t = 2$ convient pour les trois équations.

**Lire une représentation paramétrique** : les constantes donnent un point (pour $t = 0$), les coefficients de $t$ un vecteur directeur.

## 2. Équation cartésienne d'un plan

**Théorème.** Le plan $\mathcal{P}$ passant par $A$ et de vecteur normal $\vec{n}\,(a\,;b\,;c)$ a une équation de la forme $ax + by + cz + d = 0$.

Réciproquement, si $(a\,;b\,;c) \neq (0\,;0\,;0)$, l'ensemble des points vérifiant $ax + by + cz + d = 0$ est un plan de vecteur normal $\vec{n}\,(a\,;b\,;c)$.

*Démonstration.* $M \in \mathcal{P} \iff \overrightarrow{AM} \cdot \vec{n} = 0 \iff a(x - x_A) + b(y - y_A) + c(z - z_A) = 0$, qui s'écrit $ax + by + cz + d = 0$ avec $d = -(ax_A + by_A + cz_A)$.

> **Exemple.** Plan passant par $A(1\,;2\,;-1)$ de vecteur normal $\vec{n}\,(2\,;-1\,;3)$ : $2x - y + 3z + d = 0$ et $A$ vérifie $2 - 2 - 3 + d = 0$, donc $d = 3$.
> $\mathcal{P} : 2x - y + 3z + 3 = 0$.

**Plans particuliers** : $z = 0$ est le plan $(xOy)$ ; $x = 2$ est le plan parallèle à $(yOz)$ passant par $(2\,;0\,;0)$.

## 3. Positions relatives par le calcul

- **Droite et plan** : on remplace $x$, $y$, $z$ de la représentation paramétrique dans l'équation du plan. Une solution unique en $t$ : point d'intersection. Aucune solution : droite parallèle au plan. Infinité : droite contenue dans le plan.
  Autre critère : $d$ est parallèle à $\mathcal{P}$ si et seulement si $\vec{u} \cdot \vec{n} = 0$.
- **Deux plans** : parallèles si et seulement si leurs vecteurs normaux sont colinéaires ; **perpendiculaires** si leurs vecteurs normaux sont orthogonaux.
- **Deux droites** : si les vecteurs directeurs sont colinéaires, elles sont parallèles ; sinon, on résout le système à deux paramètres $t$ et $s$. Une solution : sécantes ; aucune : non coplanaires.

## 4. Projeté orthogonal d'un point

**Sur un plan** $\mathcal{P} : ax + by + cz + d = 0$. Le projeté $H$ de $M$ est l'intersection de $\mathcal{P}$ avec la droite passant par $M$ et dirigée par $\vec{n}$.

> **Exemple.** $M(3\,;1\,;4)$ et $\mathcal{P} : 2x - y + 3z + 3 = 0$. La droite : $x = 3 + 2t$, $y = 1 - t$, $z = 4 + 3t$. Dans l'équation : $2(3 + 2t) - (1 - t) + 3(4 + 3t) + 3 = 20 + 14t = 0$, donc $t = -\dfrac{10}{7}$.
> $H\left(\dfrac{1}{7}\,;\dfrac{17}{7}\,;-\dfrac{2}{7}\right)$ et la distance de $M$ au plan vaut $MH = |t| \times \|\vec{n}\| = \dfrac{10}{7}\sqrt{14} \approx 5{,}35$.

**Sur une droite** $d$ (point $A$, vecteur $\vec{u}$). On cherche $H(t)$ sur $d$ tel que $\overrightarrow{MH} \cdot \vec{u} = 0$ : c'est une équation du premier degré en $t$.

# Exercices

### Exercice 1 · ★☆☆☆☆

On donne $A(2\,;-1\,;0)$ et $B(3\,;1\,;4)$.

1. Donner une représentation paramétrique de la droite $(AB)$.
2. Le point $C(5\,;5\,;12)$ appartient-il à $(AB)$ ?

<details><summary>Corrigé</summary>

1. $\overrightarrow{AB}\,(1\,;2\,;4)$ : $x = 2 + t$, $y = -1 + 2t$, $z = 4t$, $t \in \mathbb{R}$.
2. $x = 5$ donne $t = 3$ ; alors $y = 5$ et $z = 12$ : oui, $C \in (AB)$.

</details>

### Exercice 2 · ★★☆☆☆

1. Déterminer une équation cartésienne du plan $\mathcal{P}$ passant par $A(1\,;0\,;-2)$ et de vecteur normal $\vec{n}\,(3\,;-1\,;2)$.
2. Le point $B(0\,;1\,;0)$ appartient-il à $\mathcal{P}$ ?

<details><summary>Corrigé</summary>

1. $3x - y + 2z + d = 0$ avec $3 - 0 - 4 + d = 0$, donc $d = 1$ : $\mathcal{P} : 3x - y + 2z + 1 = 0$.
2. $0 - 1 + 0 + 1 = 0$ : oui.

</details>

### Exercice 3 · ★★☆☆☆

Déterminer l'intersection de la droite $d : \begin{cases} x = 1 + t \\ y = 2 - t \\ z = 3t \end{cases}$ ($t \in \mathbb{R}$) et du plan $\mathcal{P} : x + y + z - 6 = 0$.

<details><summary>Corrigé</summary>

$(1 + t) + (2 - t) + 3t - 6 = 0 \iff 3t - 3 = 0 \iff t = 1$. La droite coupe le plan au point $(2\,;1\,;3)$.

</details>

### Exercice 4 · ★★★☆☆

On considère $d_1 : \begin{cases} x = 1 + t \\ y = 2t \\ z = -1 + t \end{cases}$ et $d_2 : \begin{cases} x = 2 + s \\ y = 1 - s \\ z = s \end{cases}$ ($t, s \in \mathbb{R}$). Étudier leur position relative.

<details><summary>Corrigé</summary>

Vecteurs directeurs $(1\,;2\,;1)$ et $(1\,;-1\,;1)$ : non colinéaires, les droites ne sont pas parallèles.

On résout $\begin{cases} 1 + t = 2 + s \\ 2t = 1 - s \\ -1 + t = s \end{cases}$. La 3ᵉ donne $s = t - 1$, et la 1ʳᵉ est alors toujours vraie. La 2ᵉ donne $2t = 2 - t$, soit $t = \dfrac{2}{3}$ et $s = -\dfrac{1}{3}$.

Les droites sont **sécantes** en $\left(\dfrac{5}{3}\,;\dfrac{4}{3}\,;-\dfrac{1}{3}\right)$.

</details>

### Exercice 5 · ★★★★☆

On donne $A(1\,;0\,;0)$, $B(0\,;2\,;0)$ et $C(0\,;0\,;3)$.

1. Déterminer un vecteur normal $\vec{n}\,(a\,;b\,;c)$ au plan $(ABC)$, puis une équation cartésienne de ce plan.
2. Déterminer le projeté orthogonal $H$ de l'origine $O$ sur $(ABC)$ et la distance de $O$ à ce plan.

<details><summary>Corrigé</summary>

1. $\overrightarrow{AB}\,(-1\,;2\,;0)$ et $\overrightarrow{AC}\,(-1\,;0\,;3)$ ne sont pas colinéaires. $\vec{n} \cdot \overrightarrow{AB} = -a + 2b = 0$ et $\vec{n} \cdot \overrightarrow{AC} = -a + 3c = 0$. Avec $a = 6$ : $b = 3$, $c = 2$.

   $6x + 3y + 2z + d = 0$ et $A$ donne $d = -6$ : $(ABC) : 6x + 3y + 2z - 6 = 0$.

2. $H(6t\,;3t\,;2t)$ et $36t + 9t + 4t - 6 = 0$, donc $t = \dfrac{6}{49}$ : $H\left(\dfrac{36}{49}\,;\dfrac{18}{49}\,;\dfrac{12}{49}\right)$.

   $OH = |t| \times \|\vec{n}\| = \dfrac{6}{49} \times 7 = \dfrac{6}{7}$.

</details>

### Exercice 6 · ★★★★★

1. Déterminer le projeté orthogonal $H$ du point $M(4\,;1\,;1)$ sur la droite $d : \begin{cases} x = 1 + t \\ y = -1 + 2t \\ z = 2t \end{cases}$, puis la distance de $M$ à $d$.
2. On considère les plans $\mathcal{P} : 2x - y + z - 1 = 0$ et $\mathcal{Q} : x + y - z + 2 = 0$. Montrer qu'ils sont perpendiculaires, puis déterminer une représentation paramétrique de leur droite d'intersection.

<details><summary>Corrigé</summary>

1. $H(1 + t\,;-1 + 2t\,;2t)$, $\overrightarrow{MH}\,(t - 3\,;2t - 2\,;2t - 1)$ et $\vec{u}\,(1\,;2\,;2)$.

   $\overrightarrow{MH} \cdot \vec{u} = (t - 3) + 2(2t - 2) + 2(2t - 1) = 9t - 9 = 0$, donc $t = 1$ et $H(2\,;1\,;2)$.

   $\overrightarrow{MH}\,(-2\,;0\,;1)$, d'où une distance $MH = \sqrt{5}$.

2. $\vec{n}\,(2\,;-1\,;1)$ et $\vec{n'}\,(1\,;1\,;-1)$ : $\vec{n} \cdot \vec{n'} = 2 - 1 - 1 = 0$, les plans sont perpendiculaires (donc sécants).

   On pose $z = t$ : $\begin{cases} 2x - y = 1 - t \\ x + y = -2 + t \end{cases}$. En additionnant : $3x = -1$, donc $x = -\dfrac{1}{3}$ puis $y = -\dfrac{5}{3} + t$.

   Intersection : $x = -\dfrac{1}{3}$, $y = -\dfrac{5}{3} + t$, $z = t$ ($t \in \mathbb{R}$), droite de vecteur directeur $(0\,;1\,;1)$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Un point et un vecteur directeur de $x = 2 + 3t$, $y = -t$, $z = 5$ <details><summary>Réponse</summary>$(2\,;0\,;5)$ et $(3\,;-1\,;0)$</details>
2. Un vecteur normal au plan $x - 2y + 4z - 7 = 0$ <details><summary>Réponse</summary>$(1\,;-2\,;4)$</details>
3. $O$ appartient-il au plan $3x + y - z = 0$ ? <details><summary>Réponse</summary>Oui ($d = 0$)</details>
4. Plan de vecteur normal $\vec{k}$ passant par $(0\,;0\,;4)$ <details><summary>Réponse</summary>$z = 4$</details>
5. $(1\,;1\,;1)$ est-il dans $x + y + z - 3 = 0$ ? <details><summary>Réponse</summary>Oui</details>
6. Plans $x + y = 1$ et $2x + 2y = 5$ <details><summary>Réponse</summary>Parallèles (strictement)</details>
7. Plans $x + y + z = 0$ et $x - y = 3$ <details><summary>Réponse</summary>Perpendiculaires ($\vec{n} \cdot \vec{n'} = 0$)</details>
8. Droite de vecteur $(1\,;1\,;0)$ et plan $x - y + 2z = 7$ <details><summary>Réponse</summary>Parallèles ($\vec{u} \cdot \vec{n} = 0$)</details>
9. Représentation paramétrique de l'axe $(Oz)$ <details><summary>Réponse</summary>$x = 0$, $y = 0$, $z = t$</details>
10. Équation du plan $(xOz)$ <details><summary>Réponse</summary>$y = 0$</details>
11. Valeur de $d$ pour que $A(1\,;2\,;3)$ soit dans $x + y + z + d = 0$ <details><summary>Réponse</summary>$d = -6$</details>
12. Point de paramètre $t = -1$ sur $x = 1 + 2t$, $y = 3t$, $z = 4$ <details><summary>Réponse</summary>$(-1\,;-3\,;4)$</details>

# Fiches méthodes

## Déterminer une représentation paramétrique d'une droite

1. Trouver un point $A$ de la droite et un vecteur directeur $\vec{u}$ (par exemple $\overrightarrow{AB}$ si on connaît deux points).
2. Écrire $x = x_A + ta$, $y = y_A + tb$, $z = z_A + tc$, **sans oublier** « $t \in \mathbb{R}$ ».

Pour tester si un point est sur la droite : trouver $t$ avec une équation, **vérifier** les deux autres.

## Déterminer une équation cartésienne de plan

1. Trouver un vecteur normal $\vec{n}\,(a\,;b\,;c)$ : donné, ou à chercher orthogonal à deux vecteurs non colinéaires du plan (système $\vec{n} \cdot \vec{u} = 0$, $\vec{n} \cdot \vec{v} = 0$, en fixant une coordonnée).
2. Écrire $ax + by + cz + d = 0$ et trouver $d$ avec un point du plan.

## Trouver l'intersection d'une droite et d'un plan

Remplacer $x$, $y$, $z$ (en fonction de $t$) dans l'équation du plan, résoudre en $t$, puis reporter $t$ dans la représentation paramétrique.

## Projeté orthogonal et distance à un plan

1. Écrire la droite passant par $M$ et dirigée par $\vec{n}$.
2. L'intersecter avec le plan : on obtient $t$ et le point $H$.
3. Distance : $MH = |t| \times \|\vec{n}\|$ (ou calcul direct de $MH$).
